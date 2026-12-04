import { BrainCircuit, Code2, Database, Layers, Server, Workflow } from 'lucide-react'
import LogoLoop from '@/components/reactbits/LogoLoop'
import SpotlightCard from '@/components/reactbits/SpotlightCard'
import { SectionHeading } from '@/components/common/SectionHeading'
import { RevealGroup, RevealItem, Reveal } from '@/components/common/Reveal'
import { BrandIcon } from '@/components/common/BrandIcon'
import { logoIcons, skillGroups } from '@/data/skills'

const groupIcons = {
  languages: Code2,
  backend: Server,
  frontend: Layers,
  ai: BrainCircuit,
  data: Database,
  devops: Workflow,
}

// Logos are drawn in off-white and take their brand color on hover.
// Dark brand colors (e.g. GitHub, Ollama) would be invisible on black, so they stay light.
const logos = logoIcons.map((icon) => {
  const hex = `#${icon.hex}`
  const luminance = parseInt(icon.hex.slice(0, 2), 16) + parseInt(icon.hex.slice(2, 4), 16) + parseInt(icon.hex.slice(4, 6), 16)
  return {
    node: <BrandIcon icon={icon} className="size-[var(--logoloop-logoHeight)]" />,
    title: icon.title,
    ariaLabel: icon.title,
    hoverColor: luminance > 150 ? hex : '#ffffff',
  }
})

export function Skills() {
  return (
    <section id="skills" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index="02" label="Skills & Technologies" title="A toolbox built" accent="around shipping.">
          The languages, frameworks and tools I use across backend, mobile, web and AI work.
        </SectionHeading>
      </div>

      <Reveal className="border-y border-line py-8 text-paper/50">
        <LogoLoop
          logos={logos}
          speed={50}
          direction="left"
          logoHeight={30}
          gap={56}
          pauseOnHover
          fadeOut
          labels="hover"
          ariaLabel="Technologies I work with"
        />
      </Reveal>

      <div className="mx-auto max-w-6xl px-6">
        <RevealGroup className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => {
            const Icon = groupIcons[group.id] ?? Code2
            return (
              <RevealItem key={group.id} className="h-full">
                <SpotlightCard
                  className="group h-full !rounded-2xl !p-6"
                  spotlightColor="rgba(61, 123, 255, 0.35)"
                  intensity={0.18}
                  spotlightSize={320}
                  borderGlow={0.8}
                >
                  <div className="flex items-start justify-between">
                    <div className="grid size-10 place-items-center rounded-xl border border-line bg-white/[0.03] text-paper transition-colors duration-300 group-hover:border-volt/50 group-hover:text-volt">
                      <Icon className="size-5" />
                    </div>
                    <span className="font-mono text-xs text-faint">{String(group.items.length).padStart(2, '0')}</span>
                  </div>
                  <h3 className="mt-6 text-lg font-medium text-paper">{group.title}</h3>
                  <p className="mt-1 text-sm text-dim">{group.description}</p>
                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-md border border-line bg-white/[0.02] px-2 py-1 font-mono text-xs text-paper/80 transition-colors duration-200 hover:border-paper/25 hover:text-paper"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </RevealItem>
            )
          })}
        </RevealGroup>
      </div>
    </section>
  )
}
