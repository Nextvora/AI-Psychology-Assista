'use client'

import Link from 'next/link'
import { MessageCircle } from 'lucide-react'

export function FloatingChatButton() {
  return (
    <Link href="/chat" className="fixed bottom-6 right-6 z-40 animate-float">
      <div className="h-14 w-14 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all flex items-center justify-center hover:scale-110 cursor-pointer group">
        <MessageCircle size={24} className="group-hover:rotate-12 transition-transform" />
      </div>
    </Link>
  )
}
