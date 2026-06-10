'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { Brain, Stethoscope, Heart, MessageSquare, Award, Users, MessageCircle } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Floating Chat Button */}
      <Link href="/chat" className="fixed bottom-6 right-6 z-40 animate-float">
        <div className="h-14 w-14 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all flex items-center justify-center hover:scale-110 cursor-pointer">
          <MessageCircle size={24} />
        </div>
      </Link>

      <Navigation />

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-1/2 -right-1/2 w-full h-full rounded-full bg-primary/5 blur-3xl" />
          <div className="absolute -bottom-1/2 -left-1/2 w-full h-full rounded-full bg-accent/5 blur-3xl" />
        </div>

        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-8 items-center">
            <div className="animate-slide-up space-y-8">
              <div className="space-y-4">
                <h1 className="text-balance text-5xl font-bold leading-tight text-foreground md:text-6xl">
                  Professional Medical
                  <span className="text-primary"> Psychology</span>
                  <br />
                  Support
                </h1>
                <p className="text-pretty text-lg text-muted-foreground md:text-xl leading-relaxed">
                  Expert psychological consultation combined with AI-powered educational support for your mental health and wellness journey.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Link href="/contact">
                  <Button className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg">
                    Schedule Consultation
                  </Button>
                </Link>
                <Link href="#chat">
                  <Button
                    variant="outline"
                    className="w-full sm:w-auto px-8 py-6 text-lg border-border hover:bg-muted"
                  >
                    Chat with AI
                  </Button>
                </Link>
              </div>

              <div className="flex items-center gap-6 pt-6">
                <div className="flex -space-x-3">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="h-12 w-12 rounded-full bg-gradient-to-br from-primary to-accent border-2 border-background"
                    />
                  ))}
                </div>
                <div>
                  <p className="font-semibold text-foreground">500+ Clients</p>
                  <p className="text-sm text-muted-foreground">Trusted by patients worldwide</p>
                </div>
              </div>
            </div>

            <div className="relative animate-fade-in">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl blur-2xl" />
              <Card className="relative p-8 backdrop-blur-sm border-primary/20 bg-card/50">
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Brain className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Evidence-Based</h3>
                      <p className="text-sm text-muted-foreground">Clinical expertise meets modern psychology</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <Stethoscope className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Professional</h3>
                      <p className="text-sm text-muted-foreground">Certified medical psychology practitioners</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                      <Heart className="h-6 w-6 text-secondary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Compassionate</h3>
                      <p className="text-sm text-muted-foreground">Personalized care tailored to your needs</p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30 border-y border-border">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center animate-slide-up">
            <h2 className="text-4xl font-bold text-foreground mb-4">Our Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive psychological support tailored to your unique needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: MessageSquare,
                title: 'Individual Therapy',
                description:
                  'One-on-one psychological counseling for anxiety, depression, trauma, and more',
                color: 'primary',
              },
              {
                icon: Users,
                title: 'Family Therapy',
                description:
                  'Strengthen family relationships and improve communication patterns',
                color: 'accent',
              },
              {
                icon: Award,
                title: 'Wellness Coaching',
                description:
                  'Evidence-based strategies for stress management and mental well-being',
                color: 'secondary',
              },
            ].map((service, index) => (
              <Card
                key={index}
                className="p-6 border-border/50 hover:border-primary/50 hover:shadow-lg transition-all duration-300 hover:scale-105 hover:-translate-y-1 animate-scale-in"
                style={{
                  animationDelay: `${index * 0.1}s`,
                }}
              >
                <div className={`h-12 w-12 rounded-lg bg-${service.color}/10 flex items-center justify-center mb-4`}>
                  <service.icon className={`h-6 w-6 text-${service.color}`} />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {service.title}
                </h3>
                <p className="text-muted-foreground">{service.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* AI Chat Section */}
      <section id="chat" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center animate-slide-up">
            <h2 className="text-4xl font-bold text-foreground mb-4">AI Psychology Assistant</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Get instant educational information about mental health and psychological wellness
            </p>
          </div>

          <Link href="/chat">
            <Button className="mx-auto block bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg">
              Open Chat Interface
            </Button>
          </Link>
        </div>
      </section>

      {/* Testimonials Preview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30 border-y border-border">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center animate-slide-up">
            <h2 className="text-4xl font-bold text-foreground mb-4">Client Success Stories</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Real experiences from clients who have benefited from our services
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2].map((_, index) => (
              <Card key={index} className="p-6 border-border/50 animate-fade-in" style={{ animationDelay: `${index * 0.2}s` }}>
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-accent text-lg">
                      ★
                    </span>
                  ))}
                </div>
                <p className="text-foreground mb-4 leading-relaxed">
                  "The professional care and support I received was transformative. The combination of expert therapy and modern approaches made all the difference in my recovery journey."
                </p>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-accent" />
                  <div>
                    <p className="font-semibold text-foreground">Client Name</p>
                    <p className="text-sm text-muted-foreground">Verified Patient</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/testimonials">
              <Button variant="outline" className="border-border hover:bg-muted">
                View All Testimonials
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary/10 to-accent/10">
        <div className="mx-auto max-w-3xl text-center animate-slide-up">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Schedule a consultation or explore our educational resources today
          </p>
          <div className="flex flex-col gap-3 sm:flex-row justify-center">
            <Link href="/contact">
              <Button className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg">
                Schedule Now
              </Button>
            </Link>
            <Link href="/blog">
              <Button variant="outline" className="w-full sm:w-auto border-border hover:bg-muted px-8 py-6 text-lg">
                Read Our Blog
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
