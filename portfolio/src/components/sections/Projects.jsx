import { useState } from 'react'
import { ArrowUpRight, Globe } from 'lucide-react'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Reveal, RevealGroup, RevealItem } from '@/components/common/Reveal'
import { TiltCard } from '@/components/common/TiltCard'
import { LazyImage } from '@/components/common/LazyImage'
import { ExternalButton } from '@/components/common/ExternalButton'
import { GithubIcon } from '@/components/common/BrandIcon'
import { featuredProjects, reactProjects } from '@/data/projects'
import { cn } from '@/lib/utils'

// Bento placement for the six main projects (large screens).
const BENTO = [
  'lg:col-span-4 lg:row-span-2',
  'lg:col-span-2',
  'lg:col-span-2',
  'lg:col-span-2',
  'lg:col-span-2',
  'lg:col-span-2',
]

function TechList({ items, limit }) {
  const shown = limit ? items.slice(0, limit) : items
  const rest = limit ? items.length - shown.length : 0
  return (
    <ul className="flex flex-wrap gap-1.5">
      {shown.map((tech) => (
        <li key={tech} className="rounded-md border border-line px-2 py-0.5 font-mono text-[11px] text-dim">
          {tech}
        </li>
      ))}
      {rest > 0 && <li className="px-1 py-0.5 font-mono text-[11px] text-faint">+{rest}</li>}
    </ul>
  )
}

function ProjectCard({ project, index, large, onOpen }) {
  const body = (
    <article
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-2xl p-2 transition-colors duration-300',
        project.featured ? 'gradient-border' : 'border border-line bg-ink-2 hover:border-paper/15',
      )}
    >
      <div className={cn('relative overflow-hidden rounded-xl border border-line', large ? 'min-h-64 flex-1' : 'aspect-[16/9]')}>
        <LazyImage
          src={project.image}
          alt=""
          className="absolute inset-0"
          imgClassName="group-hover:scale-[1.04]"
        />
        {project.featured && (
          <span className="absolute left-3 top-3 rounded-full border border-line bg-ink/70 px-2.5 py-1 font-mono text-[11px] text-paper backdrop-blur-md">
            Featured
          </span>
        )}
      </div>

      <div className="flex flex-col gap-4 p-4 pt-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs text-faint">{String(index + 1).padStart(2, '0')}</p>
            <h3 className={cn('mt-1 font-medium tracking-tight text-paper', large ? 'text-2xl md:text-3xl' : 'text-lg')}>
              {project.title}
            </h3>
            <p className="mt-1 text-sm text-dim">{project.tagline}</p>
          </div>
          <ArrowUpRight className="size-5 shrink-0 text-faint transition-[color,transform] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-volt" />
        </div>
        {large && <p className="max-w-xl text-dim">{project.description}</p>}
        <TechList items={project.tech} limit={large ? undefined : 4} />
        <div className="flex flex-wrap gap-2">
          <ExternalButton href={project.github} icon={GithubIcon} size="sm">
            Code
          </ExternalButton>
          <ExternalButton href={project.demo} icon={Globe} size="sm">
            Live
          </ExternalButton>
        </div>
      </div>

      {/* Whole-card button opens the details panel; link buttons above stay clickable. */}
      <button
        type="button"
        onClick={() => onOpen(project)}
        data-cursor="View project"
        className="absolute inset-0 rounded-2xl"
        aria-label={`View details of ${project.title}`}
      />
    </article>
  )

  return project.featured ? <TiltCard className="h-full">{body}</TiltCard> : body
}

function ProjectDetails({ project, open, onOpenChange }) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full gap-0 overflow-y-auto border-line bg-ink sm:max-w-xl">
        {project && (
          <>
            <div className="relative m-3 aspect-[3/2] shrink-0 overflow-hidden rounded-xl border border-line">
              <LazyImage src={project.image} alt="" className="absolute inset-0" />
            </div>
            <SheetHeader className="px-6 pt-4">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-volt">{project.tagline}</p>
              <SheetTitle className="text-3xl font-medium tracking-tight text-paper">{project.title}</SheetTitle>
              <SheetDescription className="text-base leading-relaxed text-dim">{project.description}</SheetDescription>
            </SheetHeader>
            <div className="space-y-8 px-6 pb-10 pt-6">
              <div>
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-faint">Highlights</h3>
                <ul className="mt-3 space-y-2">
                  {project.details.map((detail) => (
                    <li key={detail} className="flex gap-3 text-paper/90">
                      <span className="mt-2.5 h-px w-3 shrink-0 bg-volt" aria-hidden="true" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-faint">Technologies</h3>
                <div className="mt-3">
                  <TechList items={project.tech} />
                </div>
              </div>
              <div className="flex flex-wrap gap-2 border-t border-line pt-6">
                <ExternalButton href={project.github} icon={GithubIcon}>
                  Source code
                </ExternalButton>
                <ExternalButton href={project.demo} icon={Globe}>
                  Live demo
                </ExternalButton>
              </div>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}

function ReactProjectCard({ project }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-ink-2 p-2 transition-colors duration-300 hover:border-paper/15">
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-line">
        <LazyImage
          src={project.image}
          alt={`Screenshot of ${project.title}`}
          className="absolute inset-0"
          imgClassName="object-top group-hover:scale-[1.04]"
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-volt">{project.label}</p>
        <h4 className="text-lg font-medium tracking-tight text-paper">{project.title}</h4>
        <p className="flex-1 text-sm leading-relaxed text-dim">{project.description}</p>
        <TechList items={project.tech} />
        <div className="flex flex-wrap gap-2 pt-1">
          <ExternalButton href={project.github} icon={GithubIcon} size="sm">
            Code
          </ExternalButton>
          <ExternalButton href={project.demo} icon={Globe} size="sm">
            Live
          </ExternalButton>
        </div>
      </div>
    </article>
  )
}

export function Projects() {
  // `selected` is kept after closing so the panel content stays visible during its exit animation.
  const [selected, setSelected] = useState(null)
  const [open, setOpen] = useState(false)
  const openProject = (project) => {
    setSelected(project)
    setOpen(true)
  }

  return (
    <section id="projects" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index="03" label="Featured Projects" title="Things I have" accent="designed and built.">
          From microservices and mobile apps to AI agents and evaluation tooling. Select a project to read more.
        </SectionHeading>

        <RevealGroup className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
          {featuredProjects.map((project, index) => (
            <RevealItem key={project.id} className={cn('md:col-span-1', index === 0 && 'md:col-span-2', BENTO[index])}>
              <ProjectCard project={project} index={index} large={index === 0} onOpen={openProject} />
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal className="mt-28 flex flex-col justify-between gap-4 border-t border-line pt-10 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-faint">Coursework</p>
            <h3 className="mt-3 text-3xl font-medium tracking-tight text-paper">
              React applications <span className="font-serif font-normal italic text-dim">step by step.</span>
            </h3>
          </div>
          <p className="max-w-md text-dim">
            Built during the “Projet d’Application de Nouvelles Technologies” module, each one focused on a React
            concept: props, state, hooks, routing, Redux and APIs.
          </p>
        </Reveal>

        <RevealGroup className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {reactProjects.map((project) => (
            <RevealItem key={project.id} className="h-full">
              <ReactProjectCard project={project} />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>

      <ProjectDetails project={selected} open={open} onOpenChange={setOpen} />
    </section>
  )
}
