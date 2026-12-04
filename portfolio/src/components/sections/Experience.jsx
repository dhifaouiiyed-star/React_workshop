import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'
import { Briefcase, GraduationCap } from 'lucide-react'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Reveal } from '@/components/common/Reveal'
import { PlaceholderNote } from '@/components/common/PlaceholderNote'
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery'
import { timeline } from '@/data/timeline'
import { visible } from '@/lib/content'
import { cn } from '@/lib/utils'

export function Experience() {
  const ref = useRef(null)
  const reduced = usePrefersReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  const entries = visible(timeline)

  return (
    <section id="experience" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index="04" label="Experience & Education" title="Where I learn" accent="and where I build.">
          My education and the experience I have gained along the way.
        </SectionHeading>

        <div ref={ref} className="relative mx-auto max-w-3xl">
          {/* Static track + line drawn as you scroll */}
          <div aria-hidden="true" className="absolute bottom-2 left-3.75 top-2 w-px bg-line" />
          <motion.div
            aria-hidden="true"
            className="absolute bottom-2 left-3.75 top-2 w-px origin-top bg-linear-to-b from-volt via-volt to-volt/0"
            style={{ scaleY: reduced ? 1 : progress }}
          />

          <ol className="space-y-12">
            {entries.map((entry) => {
              const Icon = entry.type === 'education' ? GraduationCap : Briefcase
              return (
                <Reveal as="li" key={entry.id} className="relative grid grid-cols-[32px_1fr] gap-6">
                  <span className="relative z-10 grid size-8 place-items-center rounded-full border border-line bg-ink text-volt">
                    <Icon className="size-4" />
                  </span>
                  <div
                    className={cn(
                      'rounded-2xl border bg-ink-2 p-6 transition-colors duration-300 hover:border-paper/15',
                      entry.placeholder ? 'border-dashed border-line' : 'border-line',
                    )}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                      <span className="uppercase tracking-[0.18em] text-volt">{entry.type}</span>
                      <span className="text-faint">{entry.period}</span>
                    </div>
                    <h3 className="mt-3 text-xl font-medium tracking-tight text-paper">{entry.title}</h3>
                    <p className="mt-1 text-sm text-paper/70">{entry.place}</p>
                    <p className="mt-4 leading-relaxed text-dim">{entry.description}</p>
                    {entry.tags.length > 0 && (
                      <ul className="mt-4 flex flex-wrap gap-1.5">
                        {entry.tags.map((tag) => (
                          <li key={tag} className="rounded-md border border-line px-2 py-0.5 font-mono text-[11px] text-dim">
                            {tag}
                          </li>
                        ))}
                      </ul>
                    )}
                    {entry.placeholder && <PlaceholderNote file="timeline.js" />}
                  </div>
                </Reveal>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
