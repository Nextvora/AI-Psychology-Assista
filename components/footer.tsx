'use client'

import Link from 'next/link'
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm">
                MP
              </div>
              <span className="font-semibold text-foreground">Medical Psychology</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Professional psychological consultation and evidence-based mental health support.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Quick Links</h3>
            <nav className="space-y-2">
              {[
                { id: 'services', href: '/services', label: 'Services' },
                { id: 'about', href: '/about', label: 'About' },
                { id: 'blog', href: '/blog', label: 'Blog' },
                { id: 'contact', href: '/contact', label: 'Contact' },
              ].map((item) => (
                <Link key={item.id} href={item.href}>
                  <p className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {item.label}
                  </p>
                </Link>
              ))}
            </nav>
          </div>

          {/* Resources */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Resources</h3>
            <nav className="space-y-2">
              {[
                { id: 'mental-health', href: '#', label: 'Mental Health Resources' },
                { id: 'crisis-support', href: '#', label: 'Crisis Support' },
                { id: 'support-groups', href: '#', label: 'Support Groups' },
                { id: 'faq', href: '#', label: 'FAQ' },
              ].map((item) => (
                <Link key={item.id} href={item.href}>
                  <p className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {item.label}
                  </p>
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Contact</h3>
            <div className="space-y-3">
              <a href="mailto:info@medpsychology.com" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                <Mail size={16} />
                info@medpsychology.com
              </a>
              <a href="tel:+1234567890" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                <Phone size={16} />
                +1 (234) 567-890
              </a>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin size={16} />
                New York, NY
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border my-8" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground text-center">
            © 2024 Medical Psychology Practice. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              <Linkedin size={20} />
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              <Twitter size={20} />
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              <Facebook size={20} />
            </a>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 pt-8 border-t border-border">
          <p className="text-xs text-muted-foreground text-center leading-relaxed">
            This website provides educational information only and is not a substitute for professional medical advice, diagnosis, or treatment. Always consult with a qualified healthcare provider. In case of mental health emergencies, contact emergency services or your local crisis hotline.
          </p>
        </div>
      </div>
    </footer>
  )
}
