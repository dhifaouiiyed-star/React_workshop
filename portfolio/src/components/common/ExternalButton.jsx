import { cn } from '@/lib/utils'

// Link button for external URLs (GitHub, deployment, credentials).
// When `href` is empty, it renders a non-clickable "not available yet" state,
// so a missing link is never a dead button.
export function ExternalButton({ href, icon: Icon, children, className, size = 'md' }) {
  const base = cn(
    'relative z-10 inline-flex items-center gap-2 rounded-full border font-medium transition-colors duration-300',
    size === 'sm' ? 'h-8 px-3 text-xs' : 'h-10 px-4 text-sm',
    className,
  )

  if (!href) {
    return (
      <span
        className={cn(base, 'cursor-not-allowed border-dashed border-line text-faint')}
        title="Link not added yet"
        aria-disabled="true"
      >
        {Icon && <Icon className="size-4" />}
        {children}
        <span className="sr-only">(not available yet)</span>
      </span>
    )
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={cn(base, 'border-line text-paper hover:border-volt/60 hover:bg-volt-soft')}
    >
      {Icon && <Icon className="size-4" />}
      {children}
    </a>
  )
}
