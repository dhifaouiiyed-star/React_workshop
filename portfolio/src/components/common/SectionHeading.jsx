import { Reveal } from './Reveal'

// Section title: a mono index ("02"), a label, a large title and an optional intro.
export function SectionHeading({ index, label, title, accent, children }) {
  return (
    <Reveal className="mb-12 max-w-3xl md:mb-16">
      <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-faint">
        <span className="text-volt">{index}</span>
        <span className="h-px w-8 bg-line" aria-hidden="true" />
        {label}
      </p>
      <h2 className="mt-5 text-4xl font-medium tracking-tight text-balance text-paper md:text-5xl">
        {title} {accent && <span className="font-serif text-[1.08em] font-normal italic text-dim">{accent}</span>}
      </h2>
      {children && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-dim">{children}</p>}
    </Reveal>
  )
}
