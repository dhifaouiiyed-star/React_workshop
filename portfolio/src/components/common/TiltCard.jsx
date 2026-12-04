import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import { useFinePointer, usePrefersReducedMotion } from '@/hooks/useMediaQuery'
import { cn } from '@/lib/utils'

// Subtle 3D tilt that follows the pointer. Static on touch devices and with reduced motion.
export function TiltCard({ className, children, max = 5, ...props }) {
  const fine = useFinePointer()
  const reduced = usePrefersReducedMotion()
  const enabled = fine && !reduced

  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [max, -max]), { stiffness: 200, damping: 20 })
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-max, max]), { stiffness: 200, damping: 20 })

  const onMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    px.set((event.clientX - rect.left) / rect.width - 0.5)
    py.set((event.clientY - rect.top) / rect.height - 0.5)
  }
  const onLeave = () => {
    px.set(0)
    py.set(0)
  }

  return (
    <div className={cn('[perspective:1200px]', className)}>
      <motion.div
        className="h-full [transform-style:preserve-3d]"
        style={enabled ? { rotateX, rotateY } : undefined}
        onPointerMove={enabled ? onMove : undefined}
        onPointerLeave={enabled ? onLeave : undefined}
        {...props}
      >
        {children}
      </motion.div>
    </div>
  )
}
