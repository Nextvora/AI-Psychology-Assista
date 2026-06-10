'use client'

import { Card } from '@/components/ui/card'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { FloatingChatButton } from '@/components/floating-chat-button'
import { Award, BookOpen, Heart, Users } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <FloatingChatButton />
      <Navigation />

      {/* Hero */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-border">
        <div className="mx-auto max-w-4xl">
          <div className="animate-slide-up space-y-6">
            <h1 className="text-5xl font-bold text-foreground">
              About Our Practice
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Dedicated to providing excellence in medical psychology through evidence-based care, compassionate support, and innovation in mental health treatment.
            </p>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Heart,
                title: 'Our Mission',
                description:
                  'To provide compassionate, evidence-based psychological care that empowers individuals to achieve mental wellness and personal growth.',
                color: 'primary',
              },
              {
                icon: BookOpen,
                title: 'Our Vision',
                description:
                  'A world where mental health is prioritized, accessible, and integrated with modern technology and clinical excellence.',
                color: 'accent',
              },
              {
                icon: Award,
                title: 'Our Values',
                description:
                  'Excellence, compassion, integrity, innovation, and client-centered care are the foundation of everything we do.',
                color: 'secondary',
              },
            ].map((item, index) => (
              <Card
                key={index}
                className="p-8 border-border/50 animate-scale-in"
                style={{
                  animationDelay: `${index * 0.1}s`,
                }}
              >
                <div className={`h-12 w-12 rounded-lg bg-${item.color}/10 flex items-center justify-center mb-4`}>
                  <item.icon className={`h-6 w-6 text-${item.color}`} />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-3">
                  {item.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30 border-y border-border">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center animate-slide-up">
            Meet Our Team
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Dr. Sarah Johnson',
                title: 'Clinical Psychologist & Founder',
                credentials: 'Ph.D. in Clinical Psychology',
                bio: 'With 15+ years of clinical experience, Dr. Johnson specializes in trauma-focused therapy and evidence-based treatment approaches.',
              },
              {
                name: 'Dr. Michael Chen',
                title: 'Medical Psychologist',
                credentials: 'M.D., Board Certified',
                bio: 'Expert in psychiatric consultation and neuropsychological assessment with a focus on integrated mental health care.',
              },
              {
                name: 'Dr. Emma Williams',
                title: 'Family Therapist',
                credentials: 'Ph.D. in Family Psychology',
                bio: 'Specialized in family dynamics and relationship counseling, helping families build stronger connections.',
              },
            ].map((member, index) => (
              <Card
                key={index}
                className="p-8 border-border/50 animate-fade-in"
                style={{
                  animationDelay: `${index * 0.15}s`,
                }}
              >
                <div className="h-24 w-24 rounded-full bg-gradient-to-br from-primary to-accent mb-6" />
                <h3 className="text-2xl font-bold text-foreground mb-1">
                  {member.name}
                </h3>
                <p className="text-primary font-semibold mb-2">{member.title}</p>
                <p className="text-sm text-muted-foreground mb-4">{member.credentials}</p>
                <p className="text-foreground leading-relaxed">{member.bio}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Experience & Expertise */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center animate-slide-up">
            Our Expertise
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'Specializations',
                items: [
                  'Anxiety Disorders',
                  'Mood Disorders',
                  'Trauma & PTSD',
                  'OCD & Related Disorders',
                  'Addiction & Substance Use',
                  'Personality Disorders',
                ],
              },
              {
                title: 'Treatment Approaches',
                items: [
                  'Cognitive Behavioral Therapy (CBT)',
                  'Dialectical Behavior Therapy (DBT)',
                  'Psychodynamic Therapy',
                  'EMDR',
                  'Mindfulness-Based Therapy',
                  'Acceptance & Commitment Therapy (ACT)',
                ],
              },
            ].map((section, sectionIndex) => (
              <div key={sectionIndex} className="space-y-6">
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  {section.title}
                </h3>
                <div className="space-y-3">
                  {section.items.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 p-3 rounded-lg bg-card/50 border border-border/50 animate-fade-in"
                      style={{
                        animationDelay: `${index * 0.05}s`,
                      }}
                    >
                      <div className="h-2 w-2 rounded-full bg-primary" />
                      <span className="text-foreground">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30 border-y border-border">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold text-foreground mb-12 animate-slide-up">
            Certifications & Memberships
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              'APA Member',
              'Board Certified',
              'ABPP Certified',
              'Licensed Practitioner',
              'ISSTD Member',
              'IACP Certified',
              'EMDR Trained',
              'DBT Certified',
            ].map((cert, index) => (
              <div
                key={index}
                className="p-4 rounded-lg border-2 border-primary/30 bg-primary/5 text-center animate-scale-in"
                style={{
                  animationDelay: `${index * 0.06}s`,
                }}
              >
                <p className="text-sm font-semibold text-primary">{cert}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center animate-slide-up">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Let's Begin Your Journey Together
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Schedule a consultation to discuss your needs with our experienced professionals
          </p>
          <Link href="/contact">
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg">
              Schedule Consultation
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
