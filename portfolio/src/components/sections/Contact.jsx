import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import { MagneticButton } from '@/components/common/MagneticButton'
import { Reveal } from '@/components/common/Reveal'
import { GithubIcon, LinkedinIcon } from '@/components/common/BrandIcon'
import { profile } from '@/data/profile'

const channels = [
  { id: 'github', label: 'GitHub', href: profile.socials.github, icon: GithubIcon },
  { id: 'linkedin', label: 'LinkedIn', href: profile.socials.linkedin, icon: LinkedinIcon },
  { id: 'email', label: 'Email', href: `mailto:${profile.email}`, icon: Mail },
]

function CopyEmail() {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return undefined
    const timer = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(timer)
  }, [copied])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex h-12 items-center gap-2 rounded-full border border-line px-5 font-mono text-sm text-paper transition-colors duration-300 hover:border-paper/30"
      aria-label={`Copy email address ${profile.email}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={copied ? 'done' : 'copy'}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.15 }}
          className="inline-flex items-center gap-2"
        >
          {copied ? <Check className="size-4 text-volt" /> : <Copy className="size-4" />}
          {copied ? 'Copied' : profile.email}
        </motion.span>
      </AnimatePresence>
      <span className="sr-only" aria-live="polite">
        {copied ? 'Email copied to clipboard' : ''}
      </span>
    </button>
  )
}

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-28 md:py-40">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[420px] bg-[radial-gradient(ellipse_at_bottom,rgb(61_123_255/0.18),transparent_65%)]" />

      <div className="relative mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-faint">
            <span className="text-volt">06</span>
            <span className="h-px w-8 bg-line" aria-hidden="true" />
            Contact
          </p>
          <h2 className="mt-6 max-w-4xl text-[clamp(2.5rem,7vw,5.5rem)] font-medium leading-[0.98] tracking-[-0.035em] text-paper">
            Have a project or an internship in mind?{' '}
            <span className="whitespace-nowrap font-serif font-normal italic text-dim">Let’s talk.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="mt-12 flex flex-wrap items-center gap-3">
          <MagneticButton href={`mailto:${profile.email}`}>
            <Mail className="size-4" />
            Send an email
          </MagneticButton>
          <CopyEmail />
        </Reveal>

        <Reveal delay={0.2} as="ul" className="mt-20 grid border-t border-line sm:grid-cols-3">
          {channels.map((channel) => {
            const Icon = channel.icon
            const content = (
              <>
                <span className="flex items-center gap-3">
                  <Icon className="size-5" />
                  {channel.label}
                </span>
                {channel.href ? (
                  <ArrowUpRight className="size-5 text-faint transition-[color,transform] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-volt" />
                ) : (
                  <span className="font-mono text-xs text-faint">soon</span>
                )}
              </>
            )
            return (
              <li key={channel.id} className="border-b border-line sm:border-r sm:last:border-r-0">
                {channel.href ? (
                  <a
                    href={channel.href}
                    target={channel.id === 'email' ? undefined : '_blank'}
                    rel="noreferrer"
                    className="group flex items-center justify-between px-1 py-6 text-lg text-paper transition-colors hover:bg-white/[0.02] sm:px-6"
                  >
                    {content}
                  </a>
                ) : (
                  <span
                    aria-disabled="true"
                    title="Link not added yet"
                    className="flex items-center justify-between px-1 py-6 text-lg text-faint sm:px-6"
                  >
                    {content}
                  </span>
                )}
              </li>
            )
          })}
        </Reveal>
      </div>
    </section>
  )
}
