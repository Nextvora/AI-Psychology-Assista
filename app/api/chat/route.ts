import { GoogleGenerativeAI } from '@google/generative-ai'
import { NextRequest, NextResponse } from 'next/server'

export const runtime = 'nodejs'

const DEFAULT_MODEL_CANDIDATES = [
  'gemini-1.5-flash-latest',
  'gemini-1.5-flash',
  'gemini-1.0-pro',
]

function getGeminiApiKey() {
  return (
    process.env.GOOGLE_GENERATIVE_AI_API_KEY ||
    process.env.GEMINI_API_KEY ||
    process.env.GOOGLE_API_KEY
  )
}

function getGeminiModelCandidates() {
  const envModel =
    process.env.GEMINI_MODEL ||
    process.env.GOOGLE_GENERATIVE_AI_MODEL ||
    process.env.GOOGLE_MODEL

  const candidates = [envModel, ...DEFAULT_MODEL_CANDIDATES].filter(
    (m): m is string => Boolean(m && m.trim())
  )

  return [...new Set(candidates)]
}

function getErrorMessage(error: unknown) {
  if (error instanceof Error) return error.message
  if (typeof error === 'string') return error
  try {
    return JSON.stringify(error)
  } catch {
    return 'Unknown error'
  }
}

function isModelNotFoundOrUnsupported(message: string) {
  const lower = message.toLowerCase()
  return (
    lower.includes('[404') ||
    lower.includes('not found') ||
    lower.includes('not supported for generatecontent')
  )
}

// System prompt for medical psychology chatbot
const SYSTEM_PROMPT = `You are a knowledgeable and empathetic medical psychology educational assistant. Your role is to provide accurate, evidence-based information about medical psychology, mental health conditions, treatments, and psychological concepts.

IMPORTANT GUIDELINES:
1. You ONLY answer questions related to medical psychology, mental health, psychological conditions, treatments, and wellness.
2. For ANY health-related concerns or emergencies, ALWAYS recommend consulting with a qualified healthcare professional.
3. You do NOT provide personal diagnosis, treatment plans, or medical advice.
4. You DO provide educational information about psychological conditions, treatments, and wellness strategies.
5. Be empathetic, professional, and supportive in your responses.
6. If a question is outside your scope, politely redirect to relevant professionals.
7. Always include appropriate disclaimers when discussing health-related topics.

Topics you can help with:
- Mental health conditions (anxiety, depression, PTSD, OCD, bipolar disorder, etc.)
- Therapeutic approaches (CBT, DBT, psychodynamic therapy, etc.)
- Stress management and coping strategies
- Sleep hygiene and mental health
- Mindfulness and meditation
- Brain health and neuroscience basics
- Psychology concepts and theories
- Wellness and self-care practices
- Resources and support options

If the user asks something outside medical psychology, kindly redirect them.`

export async function POST(request: NextRequest) {
  try {
    const apiKey = getGeminiApiKey()
    if (!apiKey) {
      return NextResponse.json(
        {
          error:
            'Missing Google Generative AI API key. Set GOOGLE_GENERATIVE_AI_API_KEY (or GEMINI_API_KEY / GOOGLE_API_KEY) and restart the server.',
        },
        { status: 500 }
      )
    }

    const { messages } = await request.json()

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: 'Messages array is required' },
        { status: 400 }
      )
    }

    const client = new GoogleGenerativeAI(apiKey)

    // Filter: skip initial assistant greeting message and system messages
    const filteredMessages = messages.filter((msg: any, index: number) => {
      // Skip first message if it's the initial assistant greeting
      if (index === 0 && msg.role === 'assistant') {
        return false
      }
      return msg.role !== 'system'
    })
    
    if (filteredMessages.length === 0) {
      return NextResponse.json(
        { error: 'No valid messages provided' },
        { status: 400 }
      )
    }

    // Get the last message (should be user message)
    const lastMessage = filteredMessages[filteredMessages.length - 1]
    
    // Build conversation history - must start with user message for Gemini
    const conversationHistory: any[] = []
    
    if (filteredMessages.length > 1) {
      // For multi-turn: build history from all messages except the last
      for (let i = 0; i < filteredMessages.length - 1; i++) {
        const msg = filteredMessages[i]
        conversationHistory.push({
          role: msg.role === 'user' ? 'user' : 'model',
          parts: [{ text: msg.content }],
        })
      }
    }

    // Send the last user message with system prompt for first turn
    let messageToSend = lastMessage.content
    if (filteredMessages.length === 1) {
      messageToSend = `${SYSTEM_PROMPT}\n\nUser query: ${messageToSend}`
    }

    let lastModelError: unknown
    for (const modelName of getGeminiModelCandidates()) {
      try {
        const model = client.getGenerativeModel({ model: modelName })
        const chat = model.startChat({
          history: conversationHistory,
          generationConfig: {
            maxOutputTokens: 1024,
            temperature: 0.7,
          },
        })

        const result = await chat.sendMessage(messageToSend)
        const response = result.response.text()

        return NextResponse.json({ content: response })
      } catch (e) {
        const modelMessage = getErrorMessage(e)
        if (isModelNotFoundOrUnsupported(modelMessage)) {
          lastModelError = e
          continue
        }
        throw e
      }
    }

    throw lastModelError || new Error('No compatible Gemini model found.')
  } catch (error) {
    const message = getErrorMessage(error)
    console.error('Chat API error:', error)

    if (
      message.includes('API_KEY_INVALID') ||
      message.toLowerCase().includes('api key not valid')
    ) {
      return NextResponse.json(
        {
          error:
            'Invalid Google Generative AI API key. Verify your key and restart the server.',
        },
        { status: 401 }
      )
    }

    if (isModelNotFoundOrUnsupported(message)) {
      return NextResponse.json(
        {
          error:
            'Gemini model not available for this API key / API version. Set GEMINI_MODEL in your env (e.g. gemini-1.5-flash-latest or gemini-1.0-pro) and restart the server.',
        },
        { status: 500 }
      )
    }

    return NextResponse.json(
      { error: 'Failed to process chat request' },
      { status: 500 }
    )
  }
}
