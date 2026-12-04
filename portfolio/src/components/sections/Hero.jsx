import { useRef } from 'react'
import { motion } from 'motion/react'
import { ArrowDown, ArrowRight, Mail, MapPin } from 'lucide-react'
import SplitText from '@/components/reactbits/SplitText'
import RotatingText from '@/components/reactbits/RotatingText'
import { MagneticButton } from '@/components/common/MagneticButton'
import { GithubIcon, LinkedinIcon } from '@/components/common/BrandIcon'
import { useFinePointer } from '@/hooks/useMediaQuery'
import { profile } from '@/data/profile'

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay },
})

function Background({ fine }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute -top-40 left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-volt/20 blur-[120px] animate-drift" />
      <div className="dot-grid absolute inset-0" />
      {fine && <div className="dot-grid-lit absolute inset-0" />}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink" />
    </div>
  )
}

export function Hero() {
  const ref = useRef(null)
  const fine = useFinePointer()

  // Cursor-reactive dot grid: write the pointer position to CSS variables.
  const onPointerMove = (event) => {
    const rect = ref.current.getBoundingClientRect()
    ref.current.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    ref.current.style.setProperty('--my', `${event.clientY - rect.top}px`)
  }

  return (
    <section
      id="top"
      ref={ref}
      onPointerMove={fine ? onPointerMove : undefined}
      className="relative flex min-h-svh items-center overflow-hidden pb-20 pt-36"
    >
      <Background fine={fine} />

      <div className="relative mx-auto w-full max-w-6xl px-6">
        <motion.p
          {...fadeUp(0.1)}
          className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-dim"
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-volt opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex size-2 rounded-full bg-volt" />
          </span>
          {profile.availability}
        </motion.p>

        <h1 className="sr-only">
          {profile.name}, {profile.headline}
        </h1>
        <div aria-hidden="true" className="mt-8">
          <SplitText
            text="I build backends"
            tag="div"
            splitType="chars"
            effect="rise"
            trigger="load"
            delay={28}
            duration={1}
            textAlign="left"
            className="text-[clamp(2.75rem,8.5vw,7rem)] font-medium leading-[0.95] tracking-[-0.04em] text-paper"
          />
          <div className="flex flex-wrap items-baseline gap-x-[0.25em]">
            <SplitText
              text="and"
              tag="span"
              splitType="chars"
              effect="rise"
              trigger="load"
              delay={28}
              duration={1}
              textAlign="left"
              className="font-serif text-[clamp(2.75rem,8.5vw,7rem)] italic leading-[1.05] text-dim"
            />
            <SplitText
              text="AI agents."
              tag="span"
              splitType="chars"
              effect="rise"
              trigger="load"
              delay={28}
              duration={1}
              textAlign="left"
              className="text-[clamp(2.75rem,8.5vw,7rem)] font-medium leading-[1.05] tracking-[-0.04em] text-paper"
            />
          </div>
        </div>

        <motion.div {...fadeUp(0.7)} className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 text-lg text-dim md:text-xl">
          <span className="font-medium text-paper">{profile.name}</span>
          <span className="h-px w-6 bg-line" aria-hidden="true" />
          <RotatingText
            texts={profile.roles}
            effect="slide"
            rotationInterval={2400}
            splitBy="characters"
            staggerDuration={0.015}
            staggerFrom="first"
            mainClassName="overflow-hidden rounded-md bg-volt-soft px-2.5 py-0.5 font-mono text-base text-volt md:text-lg"
            aria-live="off"
          />
        </motion.div>

        <motion.p {...fadeUp(0.85)} className="mt-6 max-w-xl text-lg leading-relaxed text-dim">
          {profile.intro}
        </motion.p>

        <motion.div {...fadeUp(1)} className="mt-10 flex flex-wrap items-center gap-3">
          <MagneticButton href="#projects">
            View projects
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </MagneticButton>
          <MagneticButton href="#contact" variant="ghost">
            <Mail className="size-4" />
            Get in touch
          </MagneticButton>
        </motion.div>

        <motion.div {...fadeUp(1.15)} className="mt-14 flex flex-wrap items-center gap-6 font-mono text-xs text-faint">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="size-3.5" />
            {profile.location}
          </span>
          {profile.socials.github && (
            <a href={profile.socials.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 transition-colors hover:text-paper">
              <GithubIcon className="size-3.5" /> GitHub
            </a>
          )}
          {profile.socials.linkedin && (
            <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 transition-colors hover:text-paper">
              <LinkedinIcon className="size-3.5" /> LinkedIn
            </a>
          )}
        </motion.div>
      </div>

      <div className="absolute inset-x-0 bottom-8 hidden justify-center md:flex">
        <motion.a
          href="#about"
          {...fadeUp(1.4)}
          className="inline-flex items-center gap-2 font-mono text-xs text-faint transition-colors hover:text-paper"
        >
          <ArrowDown className="size-3.5 animate-bounce motion-reduce:animate-none" />
          Scroll
        </motion.a>
      </div>
    </section>
  )
}
