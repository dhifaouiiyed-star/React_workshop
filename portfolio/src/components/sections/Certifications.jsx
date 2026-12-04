import { Award } from 'lucide-react'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Reveal, RevealGroup, RevealItem } from '@/components/common/Reveal'
import { ExternalButton } from '@/components/common/ExternalButton'
import { PlaceholderNote } from '@/components/common/PlaceholderNote'
import { certifications } from '@/data/certifications'
import { visible } from '@/lib/content'
import { cn } from '@/lib/utils'

export function Certifications() {
  const items = visible(certifications)

  return (
    <section id="certifications" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index="05" label="Certifications" title="Credentials" accent="worth checking.">
          Technical certifications I have earned.
        </SectionHeading>

        {items.length === 0 ? (
          <Reveal className="rounded-2xl border border-dashed border-line p-10 text-center text-dim">
            Certifications will be listed here soon.
          </Reveal>
        ) : (
          <RevealGroup as="ul" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((cert) => (
              <RevealItem
                as="li"
                key={cert.id}
                className={cn(
                  'group flex flex-col rounded-2xl border bg-ink-2 p-6 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-paper/15 motion-reduce:hover:translate-y-0',
                  cert.placeholder ? 'border-dashed border-line' : 'border-line',
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="grid size-10 place-items-center rounded-xl border border-line text-paper transition-colors duration-300 group-hover:border-volt/50 group-hover:text-volt">
                    <Award className="size-5" />
                  </span>
                  <span className="font-mono text-xs text-faint">{cert.year}</span>
                </div>
                <h3 className="mt-6 text-lg font-medium text-paper">{cert.name}</h3>
                <p className="mt-1 flex-1 text-sm text-dim">{cert.issuer}</p>
                {cert.url && (
                  <div className="mt-5">
                    <ExternalButton href={cert.url} size="sm">
                      View credential
                    </ExternalButton>
                  </div>
                )}
                {cert.placeholder && <PlaceholderNote file="certifications.js" />}
              </RevealItem>
            ))}
          </RevealGroup>
        )}
      </div>
    </section>
  )
}
