'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { FloatingChatButton } from '@/components/floating-chat-button'
import { Mail, Phone, MapPin, Clock, CheckCircle } from 'lucide-react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 5000)
    setFormData({ name: '', email: '', phone: '', service: '', message: '' })
  }

  return (
    <div className="min-h-screen bg-background">
      <FloatingChatButton />
      <Navigation />

      {/* Hero */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-border">
        <div className="mx-auto max-w-4xl text-center animate-slide-up">
          <h1 className="text-5xl font-bold text-foreground mb-4">
            Get In <span className="text-primary">Touch</span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            We're here to help. Reach out to schedule a consultation or ask any questions
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-20">
            {[
              {
                icon: Mail,
                title: 'Email',
                content: 'info@medpsychology.com',
                subtext: 'Response within 24 hours',
              },
              {
                icon: Phone,
                title: 'Phone',
                content: '+1 (234) 567-890',
                subtext: 'Mon-Fri, 9AM-6PM',
              },
              {
                icon: MapPin,
                title: 'Location',
                content: 'New York, NY 10001',
                subtext: 'Private practice office',
              },
              {
                icon: Clock,
                title: 'Hours',
                content: 'By Appointment',
                subtext: 'Flexible scheduling available',
              },
            ].map((item, index) => (
              <Card
                key={index}
                className="p-6 border-border/50 text-center animate-scale-in"
                style={{
                  animationDelay: `${index * 0.1}s`,
                }}
              >
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-foreground font-medium mb-1">{item.content}</p>
                <p className="text-sm text-muted-foreground">{item.subtext}</p>
              </Card>
            ))}
          </div>

          {/* Contact Form */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <Card className="p-8 border-border/50">
                <h2 className="text-3xl font-bold text-foreground mb-8 animate-slide-up">
                  Send Us a Message
                </h2>

                {submitted && (
                  <div className="mb-6 p-4 rounded-lg bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-900 flex gap-3 animate-slide-down">
                    <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-green-900 dark:text-green-100">
                        Message Received!
                      </p>
                      <p className="text-sm text-green-800 dark:text-green-200">
                        We'll get back to you within 24 hours.
                      </p>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="animate-fade-in" style={{ animationDelay: '0s' }}>
                      <label className="block text-sm font-semibold text-foreground mb-2">
                        Full Name *
                      </label>
                      <Input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="John Doe"
                        className="w-full bg-background border-border"
                      />
                    </div>
                    <div className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
                      <label className="block text-sm font-semibold text-foreground mb-2">
                        Email *
                      </label>
                      <Input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="john@example.com"
                        className="w-full bg-background border-border"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
                      <label className="block text-sm font-semibold text-foreground mb-2">
                        Phone
                      </label>
                      <Input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+1 (234) 567-890"
                        className="w-full bg-background border-border"
                      />
                    </div>
                    <div className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
                      <label className="block text-sm font-semibold text-foreground mb-2">
                        Service Interest *
                      </label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                      >
                        <option value="">Select a service</option>
                        <option value="individual">Individual Therapy</option>
                        <option value="family">Family Therapy</option>
                        <option value="wellness">Wellness Coaching</option>
                        <option value="assessment">Neuropsychological Assessment</option>
                        <option value="group">Group Therapy</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="animate-fade-in" style={{ animationDelay: '0.4s' }}>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      placeholder="Tell us about your needs and goals..."
                      rows={6}
                      className="w-full px-4 py-3 rounded-lg bg-background border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-3 text-lg animate-fade-in"
                    style={{ animationDelay: '0.5s' }}
                  >
                    Send Message
                  </Button>
                </form>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <Card className="p-6 border-border/50 bg-card/50 animate-slide-up">
                <h3 className="text-xl font-bold text-foreground mb-4">
                  What to Expect
                </h3>
                <ul className="space-y-3">
                  {[
                    'Quick response within 24 hours',
                    'Initial consultation scheduling',
                    'Confidential assessment process',
                    'Personalized treatment planning',
                    'Flexible appointment options',
                  ].map((item, index) => (
                    <li key={index} className="flex gap-3 text-sm">
                      <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>

              <Card className="p-6 border-border/50 bg-card/50 animate-slide-up" style={{ animationDelay: '0.1s' }}>
                <h3 className="text-xl font-bold text-foreground mb-4">
                  Important Information
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  If you're experiencing a mental health crisis, please call emergency services or contact the National Crisis Hotline.
                </p>
                <Button variant="outline" className="w-full border-border">
                  Crisis Resources
                </Button>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
