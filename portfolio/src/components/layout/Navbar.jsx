import { useRef, useState } from 'react'
import { motion } from 'motion/react'
import { Menu } from 'lucide-react'
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useScrolled } from '@/hooks/useScrolled'
import { profile } from '@/data/profile'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
]

const SECTION_IDS = ['top', ...NAV_LINKS.map((link) => link.id)]

export function Navbar() {
  const active = useActiveSection(SECTION_IDS)
  const scrolled = useScrolled()
  const [open, setOpen] = useState(false)
  const pendingTarget = useRef(null)

  // The menu locks page scrolling while open, so a link's jump would be lost.
  // Remember the target, close the menu, and scroll once it has fully closed.
  const onMobileLink = (event, id) => {
    event.preventDefault()
    pendingTarget.current = id
    setOpen(false)
  }
  const onMenuClosed = (event) => {
    const id = pendingTarget.current
    if (!id) return
    event.preventDefault()
    pendingTarget.current = null
    // Wait until the dialog's scroll lock is released, then jump to the section.
    let frames = 0
    const go = () => {
      if (document.body.hasAttribute('data-scroll-locked') && frames++ < 30) {
        requestAnimationFrame(go)
        return
      }
      document.getElementById(id)?.scrollIntoView({ block: 'start' })
      history.replaceState(null, '', `#${id}`)
    }
    requestAnimationFrame(go)
  }

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      className="fixed inset-x-0 top-4 z-50 px-4"
    >
      <nav
        aria-label="Main"
        className={cn(
          'mx-auto flex h-14 max-w-5xl items-center justify-between rounded-full border pl-5 pr-2 transition-[background-color,border-color,backdrop-filter] duration-500',
          scrolled ? 'border-line bg-ink/70 backdrop-blur-xl' : 'border-transparent bg-transparent',
        )}
      >
        <a href="#top" className="flex items-center gap-2.5 font-mono text-sm tracking-tight text-paper">
          <span className="grid size-7 place-items-center rounded-full bg-paper text-[11px] font-semibold text-ink">
            {profile.initials}
          </span>
          <span className="hidden sm:inline">{profile.name}</span>
        </a>

        <ul className="hidden items-center md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                aria-current={active === link.id ? 'true' : undefined}
                className={cn(
                  'relative block rounded-full px-3.5 py-2 text-sm transition-colors duration-300',
                  active === link.id ? 'text-paper' : 'text-dim hover:text-paper',
                )}
              >
                {active === link.id && (
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute inset-0 -z-10 rounded-full bg-white/[0.07]"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="hidden h-10 items-center rounded-full bg-paper px-4 text-sm font-medium text-ink transition-colors hover:bg-white sm:inline-flex"
          >
            Let’s talk
          </a>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              className="grid size-10 place-items-center rounded-full border border-line text-paper md:hidden"
              aria-label="Open menu"
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-full border-line bg-ink sm:max-w-sm"
              onCloseAutoFocus={onMenuClosed}
            >
              <SheetTitle className="sr-only">Navigation</SheetTitle>
              <SheetDescription className="sr-only">Jump to a section of the page</SheetDescription>
              <ul className="mt-20 space-y-1 px-6">
                {NAV_LINKS.map((link, index) => (
                  <motion.li
                    key={link.id}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * index + 0.1 }}
                  >
                    <a
                      href={`#${link.id}`}
                      onClick={(event) => onMobileLink(event, link.id)}
                      className={cn(
                        'flex items-baseline gap-4 border-b border-line py-4 text-3xl tracking-tight',
                        active === link.id ? 'text-paper' : 'text-dim',
                      )}
                    >
                      <span className="font-mono text-xs text-volt">0{index + 1}</span>
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </motion.header>
  )
}
