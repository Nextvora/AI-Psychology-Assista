'use client'

import { Card } from '@/components/ui/card'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { FloatingChatButton } from '@/components/floating-chat-button'
import { Quote, Star } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

const testimonials = [
  {
    name: 'Jessica Mitchell',
    title: 'Verified Patient',
    condition: 'Anxiety & Depression',
    text: 'The professional care I received was truly transformative. Dr. Johnson\'s approach combined evidence-based techniques with genuine compassion. Within weeks, I felt noticeable improvements in my anxiety levels and overall well-being.',
    rating: 5,
  },
  {
    name: 'David Thompson',
    title: 'Verified Patient',
    condition: 'PTSD Recovery',
    text: 'After years of struggling with trauma, I finally found healing through the trauma-focused therapy here. The team\'s expertise and supportive environment made all the difference in my recovery journey.',
    rating: 5,
  },
  {
    name: 'Maria González',
    title: 'Verified Patient',
    condition: 'Family Relations',
    text: 'Family therapy sessions helped us communicate better and understand each other. The improvements in our relationships have been remarkable. Highly recommend!',
    rating: 5,
  },
  {
    name: 'Robert Chen',
    title: 'Verified Patient',
    condition: 'Stress Management',
    text: 'The wellness coaching program provided me with practical tools to manage stress and improve my work-life balance. The results speak for themselves.',
    rating: 5,
  },
  {
    name: 'Sarah Williams',
    title: 'Verified Patient',
    condition: 'Depression Treatment',
    text: 'I was skeptical at first, but the combined approach of therapy and the AI educational resources really helped me understand my condition better and manage my symptoms.',
    rating: 5,
  },
  {
    name: 'Michael Anderson',
    title: 'Verified Patient',
    condition: 'Anxiety Disorders',
    text: 'The professional team genuinely cares about their patients. The CBT techniques I learned are tools I use daily. This practice changed my life.',
    rating: 5,
  },
  {
    name: 'Emily Foster',
    title: 'Verified Patient',
    condition: 'Life Transitions',
    text: 'Going through major life changes, I needed professional support. The personalized care and guidance I received helped me navigate this challenging period successfully.',
    rating: 5,
  },
  {
    name: 'James Rodriguez',
    title: 'Verified Patient',
    condition: 'Mental Wellness',
    text: 'The holistic approach to mental health here is exceptional. They address not just the symptoms but the root causes. Very impressed with the care.',
    rating: 5,
  },
]

export default function TestimonialsPage() {
  return (
    <div className="min-h-screen bg-background">
      <FloatingChatButton />
      <Navigation />

      {/* Hero */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-border">
        <div className="mx-auto max-w-4xl text-center animate-slide-up">
          <h1 className="text-5xl font-bold text-foreground mb-4">
            Success Stories & Client <span className="text-primary">Testimonials</span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Real experiences from clients who have benefited from our professional psychological care
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-card/30 border-b border-border">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { number: '500+', label: 'Satisfied Clients' },
              { number: '98%', label: 'Satisfaction Rate' },
              { number: '15+', label: 'Years Experience' },
              { number: '20+', label: 'Specializations' },
            ].map((stat, index) => (
              <div
                key={index}
                className="text-center animate-scale-in"
                style={{
                  animationDelay: `${index * 0.1}s`,
                }}
              >
                <p className="text-4xl font-bold text-primary mb-2">{stat.number}</p>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card
                key={index}
                className="p-8 border-border/50 hover:border-primary/50 hover:shadow-lg transition-all duration-300 hover:scale-105 hover:-translate-y-1 animate-fade-in flex flex-col"
                style={{
                  animationDelay: `${index * 0.1}s`,
                }}
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={18} className="fill-accent text-accent" />
                  ))}
                </div>

                <Quote className="h-8 w-8 text-primary/30 mb-4" />

                <p className="text-foreground mb-6 flex-1 leading-relaxed italic">
                  "{testimonial.text}"
                </p>

                <div className="border-t border-border pt-6">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary to-accent" />
                    <div>
                      <p className="font-semibold text-foreground">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                      <p className="text-xs text-accent font-medium">{testimonial.condition}</p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Results Breakdown */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30 border-y border-border">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center animate-slide-up">
            Measurable Results
          </h2>

          <div className="space-y-6">
            {[
              { label: 'Clients Report Significant Symptom Improvement', percentage: 92 },
              { label: 'Rate Therapy Highly Effective', percentage: 94 },
              { label: 'Would Recommend Our Services', percentage: 98 },
              { label: 'Continue Treatment Long-Term', percentage: 87 },
            ].map((result, index) => (
              <div
                key={index}
                className="animate-fade-in"
                style={{
                  animationDelay: `${index * 0.1}s`,
                }}
              >
                <div className="flex justify-between items-center mb-2">
                  <p className="font-semibold text-foreground">{result.label}</p>
                  <p className="text-2xl font-bold text-primary">{result.percentage}%</p>
                </div>
                <div className="w-full h-2 rounded-full bg-muted overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all duration-1000"
                    style={{
                      animation: `slideIn 1s ease-out ${index * 0.2}s both`,
                      width: `${result.percentage}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center animate-slide-up">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Ready to Start Your Success Story?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join hundreds of clients who have transformed their lives through professional psychological care
          </p>
          <Link href="/contact">
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg">
              Schedule Your Consultation
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
