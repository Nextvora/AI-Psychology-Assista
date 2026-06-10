'use client'

import { ChatInterface } from '@/components/chat-interface'
import { Navigation } from '@/components/navigation'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { ChevronLeft } from 'lucide-react'
import Link from 'next/link'

export default function ChatPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />
      
      <div className="flex-1 flex">
        {/* Sidebar with suggestions */}
        <div className="hidden lg:block w-64 border-r border-border bg-card/30 p-6 overflow-y-auto">
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-foreground mb-3">Quick Topics</h3>
              <div className="space-y-2">
                {[
                  'Understanding Anxiety',
                  'Depression Management',
                  'Sleep & Mental Health',
                  'Stress Coping Strategies',
                  'Mindfulness Basics',
                  'Emotional Regulation',
                  'PTSD & Trauma',
                  'Therapy Approaches',
                ].map((topic, index) => (
                  <button
                    key={index}
                    className="w-full text-left px-3 py-2 rounded-lg text-sm text-muted-foreground hover:bg-primary/10 hover:text-primary transition-colors"
                  >
                    {topic}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-border pt-6">
              <h3 className="font-semibold text-foreground mb-3">Resources</h3>
              <div className="space-y-2">
                {[
                  'Crisis Support',
                  'Mental Health Conditions',
                  'Treatment Options',
                  'Wellness Tips',
                ].map((resource, index) => (
                  <button
                    key={index}
                    className="w-full text-left px-3 py-2 rounded-lg text-sm text-muted-foreground hover:bg-accent/10 hover:text-accent transition-colors"
                  >
                    {resource}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-border pt-6">
              <p className="text-xs text-muted-foreground leading-relaxed">
                This AI assistant provides educational information only. For medical advice or emergencies, contact a healthcare professional.
              </p>
            </div>
          </div>
        </div>

        {/* Chat Interface */}
        <div className="flex-1 flex flex-col">
          <ChatInterface />
        </div>
      </div>
    </div>
  )
}
