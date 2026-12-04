import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { useFinePointer, usePrefersReducedMotion } from '@/hooks/useMediaQuery'

// Shows a small label next to the cursor when hovering any element that has a
// `data-cursor="Label"` attribute (used on project cards). Disabled on touch devices.
export function ContextCursor() {
  const fine = useFinePointer()
  const reduced = usePrefersReducedMotion()
  const [label, setLabel] = useState(null)
  const x = useMotionValue(-200)
  const y = useMotionValue(-200)
  const springX = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 })
  const springY = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 })

  useEffect(() => {
    if (!fine) return undefined

    const onMove = (event) => {
      x.set(event.clientX)
      y.set(event.clientY)
    }
    const onOver = (event) => {
      const target = event.target.closest?.('[data-cursor]')
      setLabel(target ? target.getAttribute('data-cursor') : null)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver)
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
    }
  }, [fine, x, y])

  if (!fine) return null

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[60]"
      style={{ x: reduced ? x : springX, y: reduced ? y : springY }}
    >
      <AnimatePresence>
        {label && (
          <motion.span
            key="label"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.2 }}
            className="ml-4 mt-4 flex items-center gap-1 whitespace-nowrap rounded-full bg-volt px-3 py-1.5 text-xs font-medium text-white shadow-lg shadow-volt/30"
          >
            {label}
            <ArrowUpRight className="size-3.5" />
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
