import { motion } from 'motion/react'

const EASE = [0.22, 1, 0.36, 1]

// Fades and lifts its content in when it enters the viewport.
export function Reveal({ as = 'div', delay = 0, y = 24, className, children, ...props }) {
  const Component = motion[as] ?? motion.div
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: EASE, delay }}
      {...props}
    >
      {children}
    </Component>
  )
}

const groupVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
}

// Staggers the reveal of its <RevealItem> children.
export function RevealGroup({ as = 'div', className, children, ...props }) {
  const Component = motion[as] ?? motion.div
  return (
    <Component
      className={className}
      variants={groupVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-80px' }}
      {...props}
    >
      {children}
    </Component>
  )
}

export function RevealItem({ as = 'div', className, children, ...props }) {
  const Component = motion[as] ?? motion.div
  return (
    <Component className={className} variants={itemVariants} {...props}>
      {children}
    </Component>
  )
}
