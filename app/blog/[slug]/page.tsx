'use client'

import { useParams } from 'next/navigation'
import Link from 'next/link'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { FloatingChatButton } from '@/components/floating-chat-button'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Calendar, User, Clock, ArrowLeft, Share2 } from 'lucide-react'

const blogContent: Record<string, any> = {
  'understanding-anxiety': {
    title: 'Understanding Anxiety: Types, Triggers, and Effective Treatments',
    author: 'Dr. Sarah Johnson',
    date: '2024-03-10',
    readTime: '8 min read',
    category: 'Mental Health',
    content: `Anxiety is one of the most common mental health concerns affecting millions worldwide. This comprehensive guide explores the different types of anxiety disorders, their triggers, and evidence-based treatment approaches.

## What is Anxiety?

Anxiety is a natural response to stress, characterized by feelings of worry, fear, or unease. While occasional anxiety is normal, anxiety disorders occur when these feelings become persistent, intense, and interfere with daily functioning.

## Types of Anxiety Disorders

**Generalized Anxiety Disorder (GAD)**
Characterized by persistent worry about various aspects of life, lasting at least six months.

**Panic Disorder**
Involves sudden, intense episodes of fear accompanied by physical symptoms like chest pain and difficulty breathing.

**Social Anxiety Disorder**
Extreme fear of social situations and being judged by others, often leading to avoidance behaviors.

**Specific Phobias**
Intense, irrational fear of particular objects or situations, such as heights or flying.

**Agoraphobia**
Fear of situations where escape might be difficult, often leading to avoidance of public places.

## Common Triggers

Anxiety can be triggered by various factors including work stress, relationship issues, health concerns, caffeine consumption, and sleep deprivation. Understanding your personal triggers is crucial for managing anxiety effectively.

## Evidence-Based Treatments

**Cognitive Behavioral Therapy (CBT)**
The gold standard for anxiety treatment, CBT helps identify and change negative thought patterns.

**Medication**
Antidepressants and anti-anxiety medications can be prescribed by healthcare providers when appropriate.

**Lifestyle Changes**
Regular exercise, meditation, deep breathing exercises, and improved sleep habits can significantly reduce anxiety.

**Mindfulness and Meditation**
These practices help ground you in the present moment and reduce anxious thoughts about the future.

## Tips for Managing Anxiety

1. Practice deep breathing exercises daily
2. Engage in regular physical activity
3. Maintain a consistent sleep schedule
4. Limit caffeine intake
5. Connect with supportive people
6. Seek professional help when needed

Remember, anxiety is treatable, and with the right combination of strategies and professional support, you can manage it effectively and improve your quality of life.`,
  },
  'cbt-depression': {
    title: 'The Power of Cognitive Behavioral Therapy in Managing Depression',
    author: 'Dr. Michael Chen',
    date: '2024-03-05',
    readTime: '6 min read',
    category: 'Therapy',
    content: `Cognitive Behavioral Therapy (CBT) has emerged as one of the most effective treatments for depression. This article explores how CBT works and why it's so powerful in treating depressive symptoms.

## Understanding Depression

Depression is more than just feeling sad. It's a persistent mental health condition that affects mood, energy levels, motivation, and overall functioning. CBT offers a structured, evidence-based approach to managing these symptoms.

## How CBT Works for Depression

CBT operates on the principle that our thoughts, feelings, and behaviors are interconnected. By changing negative thought patterns and behaviors, we can improve our emotional state.

## Key CBT Techniques

**Thought Records**
Clients learn to identify and examine negative thoughts, challenging their validity and replacing them with more realistic alternatives.

**Behavioral Activation**
Engaging in meaningful activities, even when motivation is low, can gradually improve mood and break the cycle of depression.

**Problem-Solving**
Developing practical strategies to address life challenges reduces the sense of helplessness associated with depression.

## Why CBT is Effective

Research shows that CBT produces lasting results because it teaches clients skills they can use independently after therapy ends. It's collaborative, structured, and focused on practical solutions.

## Getting Started with CBT

If you're interested in CBT, consult with a mental health professional who specializes in this approach. CBT typically involves weekly sessions over 12-20 weeks, though duration varies based on individual needs.`,
  },
  'sleep-mental-health': {
    title: 'Sleep and Mental Health: The Connection You Need to Know',
    author: 'Dr. Emma Williams',
    date: '2024-02-28',
    readTime: '7 min read',
    category: 'Wellness',
    content: `Sleep and mental health are deeply interconnected. Understanding this relationship is crucial for maintaining overall psychological well-being. This article explores the bidirectional connection between sleep quality and mental health.

## The Sleep-Mental Health Connection

Poor sleep can exacerbate anxiety and depression, while these conditions can also impair sleep quality. This creates a challenging cycle that affects millions.

## How Sleep Affects Mental Health

Adequate sleep is essential for emotional regulation, cognitive function, and psychological resilience. During sleep, the brain consolidates memories and processes emotions.

## Sleep and Specific Conditions

**Depression**
Sleep disturbances are a key symptom of depression, and improving sleep often improves overall mood.

**Anxiety**
Poor sleep increases worry and reduces the ability to manage stress effectively.

**PTSD**
Sleep disruption is common in trauma survivors and can perpetuate PTSD symptoms.

## Tips for Better Sleep

1. Maintain a consistent sleep schedule
2. Create a dark, cool sleep environment
3. Limit screen time before bed
4. Avoid caffeine in the afternoon
5. Practice relaxation techniques
6. Exercise regularly during the day
7. Seek professional help if sleep issues persist

## When to Seek Help

If you're experiencing persistent sleep problems affecting your mental health, consult with a healthcare provider. Sleep disorders and mental health conditions often require professional intervention.`,
  },
  'trauma-recovery': {
    title: 'Trauma Recovery: Steps Toward Healing and Resilience',
    author: 'Dr. Sarah Johnson',
    date: '2024-02-20',
    readTime: '10 min read',
    category: 'Trauma',
    content: `Trauma can have profound effects on mental and physical health, but recovery is possible. This comprehensive guide outlines the path to healing from trauma with professional support.

## Understanding Trauma

Trauma results from experiencing or witnessing a disturbing event that overwhelms our ability to cope. Common traumas include accidents, violence, loss, and abuse.

## Trauma Responses

Common reactions include flashbacks, hypervigilance, emotional numbness, and avoidance behaviors. These responses are normal reactions to abnormal events.

## Evidence-Based Treatments

**Trauma-Focused CBT**
Helps process traumatic memories and reduce trauma-related symptoms.

**EMDR (Eye Movement Desensitization and Reprocessing)**
Facilitates processing of traumatic memories through guided eye movements.

**Somatic Experiencing**
Helps release trauma stored in the body through gentle physical awareness.

## The Recovery Journey

Trauma recovery is a process that typically involves:
1. Establishing safety and stability
2. Processing traumatic memories
3. Building meaning and moving forward

## Steps Toward Healing

1. Seek professional trauma-informed therapy
2. Build a support network
3. Practice self-compassion
4. Engage in grounding techniques
5. Gradually resume normal activities
6. Celebrate progress, however small

## When to Seek Help

If trauma is affecting your daily life, don't hesitate to seek professional help. Recovery is possible with appropriate support.`,
  },
  'mindfulness-science': {
    title: 'Mindfulness and Meditation: Scientific Evidence for Mental Wellness',
    author: 'Dr. Michael Chen',
    date: '2024-02-15',
    readTime: '9 min read',
    category: 'Wellness',
    content: `Mindfulness and meditation have become increasingly popular, but what does science say about their effectiveness? This article explores the neuroscience behind these practices.

## What is Mindfulness?

Mindfulness is the practice of paying attention to the present moment without judgment. It involves observing thoughts and feelings without trying to change them.

## The Science Behind Mindfulness

Research shows that regular mindfulness practice:
- Reduces activity in the default mode network (DMN), associated with rumination
- Increases gray matter density in areas related to learning and memory
- Strengthens the prefrontal cortex, improving emotional regulation
- Reduces stress hormone levels

## Benefits for Mental Health

**Anxiety Reduction**
Mindfulness helps interrupt the worry cycle and promotes present-moment awareness.

**Depression Management**
Regular practice reduces rumination and improves mood.

**Stress Relief**
Mindfulness activates the parasympathetic nervous system, promoting relaxation.

**Improved Focus**
Meditation strengthens attention and concentration.

## Getting Started with Mindfulness

Begin with simple practices:
1. Body scan meditation (5-10 minutes daily)
2. Mindful breathing (focusing on the breath)
3. Walking meditation
4. Mindful eating

## Integration Into Daily Life

Mindfulness isn't limited to formal meditation. You can practice it while:
- Having a meal
- Walking
- Listening to others
- Engaging in daily activities

## Conclusion

Scientific evidence supports the effectiveness of mindfulness and meditation for mental health. Even brief daily practice can produce significant benefits over time.`,
  },
  'building-resilience': {
    title: 'Building Resilience: Psychological Strategies for Facing Life Challenges',
    author: 'Dr. Emma Williams',
    date: '2024-02-10',
    readTime: '8 min read',
    category: 'Psychology',
    content: `Resilience—the ability to bounce back from adversity—is a skill that can be developed. This article outlines psychological strategies for building resilience in the face of life's challenges.

## What is Resilience?

Resilience is not about avoiding difficulties but rather developing the ability to recover from them. It's a set of skills that can be learned and strengthened.

## Key Components of Resilience

**1. Realistic Optimism**
Maintaining hope while acknowledging difficulties, believing that challenges are manageable.

**2. Emotional Regulation**
Managing emotions effectively without being overwhelmed by them.

**3. Problem-Solving Skills**
Developing practical strategies to address challenges.

**4. Social Connection**
Maintaining strong relationships that provide support during difficult times.

**5. Self-Efficacy**
Believing in your ability to handle challenges.

## Strategies for Building Resilience

**Develop a Growth Mindset**
View challenges as opportunities to learn rather than threats to avoid.

**Build Strong Relationships**
Cultivate connections with supportive people who provide emotional and practical support.

**Practice Self-Care**
Maintain physical health through exercise, sleep, and nutrition.

**Set Realistic Goals**
Break large challenges into manageable steps.

**Learn from Past Challenges**
Reflect on how you've overcome difficulties before.

**Maintain Perspective**
Remember that difficulties are temporary and manageable.

## Resilience in Action

Building resilience is an ongoing process. By implementing these strategies consistently, you develop the psychological foundation to face life's challenges with greater confidence and competence.

## Seeking Support

If you're struggling to build resilience, working with a therapist can provide guidance and support tailored to your specific circumstances.`,
  },
}

export default function BlogArticlePage() {
  const params = useParams()
  const slug = params?.slug as string
  const article = blogContent[slug]

  if (!article) {
    return (
      <div className="min-h-screen bg-background">
        <FloatingChatButton />
        <Navigation />
        <div className="py-20 px-4 text-center">
          <h1 className="text-3xl font-bold text-foreground mb-4">Article Not Found</h1>
          <Link href="/blog">
            <Button>Back to Blog</Button>
          </Link>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <article className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          {/* Back Button */}
          <Link href="/blog" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-8 animate-fade-in">
            <ArrowLeft size={20} />
            Back to Blog
          </Link>

          {/* Header */}
          <div className="mb-8 animate-slide-up">
            <div className="flex gap-3 mb-4">
              <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
                {article.category}
              </span>
              <span className="text-xs text-muted-foreground">{article.readTime}</span>
            </div>
            <h1 className="text-5xl font-bold text-foreground leading-tight mb-6">
              {article.title}
            </h1>
            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <User size={16} />
                {article.author}
              </div>
              <div className="flex items-center gap-2">
                <Calendar size={16} />
                {new Date(article.date).toLocaleDateString()}
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="prose prose-invert max-w-none mb-12 animate-fade-in">
            <div className="text-foreground leading-relaxed whitespace-pre-wrap space-y-4">
              {article.content.split('\n\n').map((paragraph: string, i: number) => {
                if (paragraph.startsWith('##')) {
                  return (
                    <h2 key={i} className="text-3xl font-bold text-foreground mt-8 mb-4">
                      {paragraph.replace('## ', '')}
                    </h2>
                  )
                }
                if (paragraph.startsWith('**') && paragraph.includes('**')) {
                  const parts = paragraph.split('\n')
                  return (
                    <div key={i} className="space-y-2">
                      {parts.map((part, j) => (
                        <p key={j} className="text-muted-foreground">
                          {part.replace(/\*\*/g, '')}
                        </p>
                      ))}
                    </div>
                  )
                }
                return (
                  <p key={i} className="text-muted-foreground">
                    {paragraph}
                  </p>
                )
              })}
            </div>
          </div>

          {/* CTA */}
          <Card className="p-8 bg-card/50 border-border/50 mb-12 animate-slide-up">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Want Professional Support?
            </h3>
            <p className="text-muted-foreground mb-6">
              If you're struggling with mental health concerns, our licensed professionals can provide evidence-based treatment tailored to your needs.
            </p>
            <Link href="/contact">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Schedule a Consultation
              </Button>
            </Link>
          </Card>

          {/* Related Articles */}
          <div className="animate-slide-up">
            <h3 className="text-2xl font-bold text-foreground mb-6">Related Articles</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Object.entries(blogContent)
                .filter(([s]) => s !== slug)
                .slice(0, 2)
                .map(([relatedSlug, relatedArticle]) => (
                  <Link key={relatedSlug} href={`/blog/${relatedSlug}`}>
                    <Card className="p-6 border-border/50 hover:border-primary/50 hover:shadow-lg transition-all cursor-pointer h-full">
                      <span className="inline-block px-2 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-3">
                        {relatedArticle.category}
                      </span>
                      <h4 className="text-lg font-semibold text-foreground mb-2">
                        {relatedArticle.title}
                      </h4>
                      <p className="text-sm text-muted-foreground">{relatedArticle.readTime}</p>
                    </Card>
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </article>

      <Footer />
    </div>
  )
}
