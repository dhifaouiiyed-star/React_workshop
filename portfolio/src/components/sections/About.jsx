import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Reveal, RevealGroup, RevealItem } from '@/components/common/Reveal'
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery'
import { about, profile } from '@/data/profile'

function Portrait() {
  const ref = useRef(null)
  const reduced = usePrefersReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])

  return (
    <div ref={ref} className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-ink-2">
      <motion.div style={reduced ? undefined : { y }} className="absolute -inset-y-[10%] inset-x-0">
        {profile.photo ? (
          <img src={profile.photo} alt={`Portrait of ${profile.name}`} loading="lazy" className="h-full w-full object-cover" />
        ) : (
          <div className="dot-grid grid h-full w-full place-items-center bg-gradient-to-br from-ink-3 via-ink-2 to-ink">
            <span className="font-serif text-[9rem] italic leading-none text-paper/15">{profile.initials}</span>
          </div>
        )}
      </motion.div>
      <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-xl border border-line bg-ink/70 px-4 py-3 font-mono text-xs backdrop-blur-md">
        <span className="text-dim">{profile.location}</span>
        <span className="text-volt">Student · Engineer</span>
      </div>
    </div>
  )
}

export function About() {
  return (
    <section id="about" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index="01" label="About" title="Engineering first," accent="then the model.">
          {profile.headline}
        </SectionHeading>

        <div className="grid gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16">
          <Reveal className="mx-auto w-full max-w-sm md:max-w-none">
            <Portrait />
          </Reveal>

          <div>
            <Reveal className="space-y-5 text-lg leading-relaxed text-dim">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </Reveal>

            <RevealGroup as="ol" className="mt-12 border-t border-line">
              {about.principles.map((principle, index) => (
                <RevealItem
                  as="li"
                  key={principle.title}
                  className="group grid grid-cols-[3rem_1fr] gap-4 border-b border-line py-6"
                >
                  <span className="font-mono text-sm text-faint transition-colors duration-300 group-hover:text-volt">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-medium text-paper">{principle.title}</h3>
                    <p className="mt-1.5 text-dim">{principle.text}</p>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>

            <Reveal className="mt-10">
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-faint">Currently interested in</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {about.interests.map((interest) => (
                  <li
                    key={interest}
                    className="rounded-full border border-line px-3.5 py-1.5 text-sm text-paper/90 transition-colors duration-300 hover:border-volt/50 hover:text-paper"
                  >
                    {interest}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
