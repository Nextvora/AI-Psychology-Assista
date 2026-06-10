'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { FloatingChatButton } from '@/components/floating-chat-button'
import { CheckCircle, MessageSquare, Users, Award, Brain, Stethoscope } from 'lucide-react'

const services = [
  {
    id: 1,
    icon: MessageSquare,
    title: 'Individual Therapy',
    description: 'Personalized one-on-one counseling sessions',
    features: [
      'Cognitive Behavioral Therapy (CBT)',
      'Trauma-Focused Therapy',
      'Anxiety & Depression Management',
      'Mindfulness-Based Approaches',
      'Life Transition Support',
    ],
    price: '$120/session',
    color: 'primary',
  },
  {
    id: 2,
    icon: Users,
    title: 'Family Therapy',
    description: 'Strengthen family bonds and communication',
    features: [
      'Family Dynamics Work',
      'Communication Skills Training',
      'Conflict Resolution',
      'Parenting Support',
      'Relationship Counseling',
    ],
    price: '$150/session',
    color: 'accent',
  },
  {
    id: 3,
    icon: Award,
    title: 'Wellness Coaching',
    description: 'Strategic guidance for mental well-being',
    features: [
      'Stress Management Strategies',
      'Sleep & Lifestyle Optimization',
      'Goal Setting & Accountability',
      'Resilience Building',
      'Work-Life Balance Coaching',
    ],
    price: '$100/session',
    color: 'secondary',
  },
  {
    id: 4,
    icon: Brain,
    title: 'Neuropsychological Assessment',
    description: 'Comprehensive cognitive evaluation',
    features: [
      'Cognitive Testing',
      'Learning Disability Assessment',
      'Memory Evaluation',
      'ADHD Assessment',
      'Detailed Report & Recommendations',
    ],
    price: '$300-400',
    color: 'primary',
  },
  {
    id: 5,
    icon: Stethoscope,
    title: 'Psychiatric Consultation',
    description: 'Medical psychology specialist review',
    features: [
      'Medical History Assessment',
      'Diagnostic Evaluation',
      'Treatment Planning',
      'Medication Review',
      'Referral Coordination',
    ],
    price: '$160/session',
    color: 'accent',
  },
  {
    id: 6,
    icon: MessageSquare,
    title: 'Group Therapy Sessions',
    description: 'Supportive community-based therapy',
    features: [
      'Anxiety & Stress Management Groups',
      'Depression Support Groups',
      'Grief & Loss Groups',
      'Social Skills Development',
      'Peer Support & Connection',
    ],
    price: '$50/session',
    color: 'secondary',
  },
]

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-background">
      <FloatingChatButton />
      <Navigation />

      {/* Hero */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-border">
        <div className="mx-auto max-w-4xl text-center animate-slide-up">
          <h1 className="text-5xl font-bold text-foreground mb-4">
            Comprehensive<span className="text-primary"> Psychological</span> Services
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Evidence-based treatments tailored to your unique needs and goals
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <Card
                  key={service.id}
                  className="p-8 border-border/50 hover:border-primary/50 hover:shadow-xl transition-all duration-300 hover:scale-105 hover:-translate-y-2 animate-scale-in flex flex-col"
                  style={{
                    animationDelay: `${index * 0.1}s`,
                  }}
                >
                  <div className={`h-14 w-14 rounded-lg bg-${service.color}/10 flex items-center justify-center mb-6`}>
                    <Icon className={`h-7 w-7 text-${service.color}`} />
                  </div>

                  <h3 className="text-2xl font-bold text-foreground mb-2">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground mb-6">{service.description}</p>

                  <div className="space-y-3 mb-8 flex-1">
                    {service.features.map((feature, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-4 border-t border-border pt-6">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Starting At</p>
                      <p className="text-2xl font-bold text-primary">{service.price}</p>
                    </div>
                    <Link href="/contact">
                      <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                        Book Now
                      </Button>
                    </Link>
                  </div>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30 border-y border-border">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center animate-slide-up">
            How Our Process Works
          </h2>

          <div className="space-y-8">
            {[
              {
                step: 1,
                title: 'Initial Consultation',
                description:
                  'We conduct a comprehensive assessment to understand your needs, background, and goals.',
              },
              {
                step: 2,
                title: 'Personalized Plan',
                description:
                  'Based on our assessment, we create a tailored treatment plan specifically for you.',
              },
              {
                step: 3,
                title: 'Regular Sessions',
                description:
                  'Consistent, professional therapy sessions designed to help you achieve your goals.',
              },
              {
                step: 4,
                title: 'Ongoing Support',
                description:
                  'Continuous monitoring and adjustment of your treatment for optimal results.',
              },
            ].map((item, index) => (
              <div
                key={index}
                className="flex gap-6 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex flex-col items-center">
                  <div className="h-12 w-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg">
                    {item.step}
                  </div>
                  {index < 3 && (
                    <div className="w-1 h-12 bg-primary/30 mt-2" />
                  )}
                </div>
                <div className="pb-8">
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground">{item.description}</p>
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
            Ready to Start Your Wellness Journey?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Choose the service that best fits your needs and schedule your first appointment
          </p>
          <Link href="/contact">
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg">
              Schedule Your Session
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
