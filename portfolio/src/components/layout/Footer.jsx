import { ArrowUp } from 'lucide-react'
import { profile } from '@/data/profile'

const YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-8 font-mono text-xs text-faint sm:flex-row sm:items-center">
        <p>
          © 2026-2027 {profile.name}. Built with React, Tailwind CSS and Motion.
        </p>
        <a href="#top" className="inline-flex items-center gap-1.5 transition-colors hover:text-paper">
          Back to top
          <ArrowUp className="size-3.5" />
        </a>
      </div>
    </footer>
  )
}
