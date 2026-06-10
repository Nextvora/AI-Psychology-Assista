'use client'

import Link from 'next/link'
import { Card } from '@/components/ui/card'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { FloatingChatButton } from '@/components/floating-chat-button'
import { Calendar, User, ArrowRight } from 'lucide-react'

const blogPosts = [
  {
    id: 1,
    title: 'Understanding Anxiety: Types, Triggers, and Effective Treatments',
    excerpt:
      'A comprehensive guide to anxiety disorders, their manifestations, and evidence-based treatment approaches that can help you regain control.',
    date: '2024-03-10',
    author: 'Dr. Sarah Johnson',
    category: 'Mental Health',
    readTime: '8 min read',
    slug: 'understanding-anxiety',
  },
  {
    id: 2,
    title: 'The Power of Cognitive Behavioral Therapy in Managing Depression',
    excerpt:
      'Explore how CBT techniques can transform negative thought patterns and help break the cycle of depression.',
    date: '2024-03-05',
    author: 'Dr. Michael Chen',
    category: 'Therapy',
    readTime: '6 min read',
    slug: 'cbt-depression',
  },
  {
    id: 3,
    title: 'Sleep and Mental Health: The Connection You Need to Know',
    excerpt:
      'Discover the bidirectional relationship between sleep quality and mental health, and practical strategies for better sleep.',
    date: '2024-02-28',
    author: 'Dr. Emma Williams',
    category: 'Wellness',
    readTime: '7 min read',
    slug: 'sleep-mental-health',
  },
  {
    id: 4,
    title: 'Trauma Recovery: Steps Toward Healing and Resilience',
    excerpt:
      'A compassionate guide to understanding trauma responses and exploring pathways to recovery with professional support.',
    date: '2024-02-20',
    author: 'Dr. Sarah Johnson',
    category: 'Trauma',
    readTime: '10 min read',
    slug: 'trauma-recovery',
  },
  {
    id: 5,
    title: 'Mindfulness and Meditation: Scientific Evidence for Mental Wellness',
    excerpt:
      'Learn about the neuroscience behind mindfulness practices and how they can improve your mental health.',
    date: '2024-02-15',
    author: 'Dr. Michael Chen',
    category: 'Wellness',
    readTime: '9 min read',
    slug: 'mindfulness-science',
  },
  {
    id: 6,
    title: 'Building Resilience: Psychological Strategies for Facing Life Challenges',
    excerpt:
      'Develop the psychological skills needed to bounce back from adversity and build lasting resilience.',
    date: '2024-02-10',
    author: 'Dr. Emma Williams',
    category: 'Psychology',
    readTime: '8 min read',
    slug: 'building-resilience',
  },
]

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-background">
      <FloatingChatButton />
      <Navigation />

      {/* Hero */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-border">
        <div className="mx-auto max-w-4xl text-center animate-slide-up">
          <h1 className="text-5xl font-bold text-foreground mb-4">
            Medical Psychology <span className="text-primary">Insights</span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Evidence-based articles and resources on mental health, psychology, and wellness
          </p>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {blogPosts.map((post, index) => (
              <Link key={post.id} href={`/blog/${post.slug}`}>
                <Card
                  className="p-6 border-border/50 hover:border-primary/50 hover:shadow-lg transition-all duration-300 hover:scale-105 hover:-translate-y-1 cursor-pointer h-full flex flex-col animate-scale-in"
                  style={{
                    animationDelay: `${index * 0.1}s`,
                  }}
                >
                  <div className="flex gap-3 mb-4">
                    <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
                      {post.category}
                    </span>
                    <span className="text-xs text-muted-foreground">{post.readTime}</span>
                  </div>

                  <h3 className="text-2xl font-bold text-foreground mb-3 leading-tight">
                    {post.title}
                  </h3>

                  <p className="text-muted-foreground mb-6 flex-1 leading-relaxed">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between pt-6 border-t border-border">
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <User size={16} />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors">
                      <Calendar size={16} />
                      <span>{new Date(post.date).toLocaleDateString()}</span>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-2 text-primary font-semibold group-hover:gap-3 transition-all">
                    Read More
                    <ArrowRight size={18} />
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30 border-y border-border">
        <div className="mx-auto max-w-3xl text-center animate-slide-up">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Stay Informed
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Subscribe to our newsletter for the latest insights on mental health and wellness
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg bg-background border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
            />
            <button className="px-6 py-3 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground font-semibold transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
