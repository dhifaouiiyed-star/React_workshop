import Magnet from '@/components/reactbits/Magnet'
import { useFinePointer } from '@/hooks/useMediaQuery'
import { cn } from '@/lib/utils'

const styles = {
  primary:
    'bg-paper text-ink hover:bg-white shadow-[0_0_0_1px_rgb(236_235_230/0.2),0_8px_30px_-8px_rgb(61_123_255/0.6)]',
  ghost: 'border border-line bg-white/[0.02] text-paper hover:border-paper/30 hover:bg-white/[0.05]',
}

// Call-to-action link that is gently pulled toward the cursor (React Bits Magnet).
// The magnetic effect is turned off on touch devices.
export function MagneticButton({ href, variant = 'primary', className, children, ...props }) {
  const fine = useFinePointer()

  return (
    <Magnet padding={60} magnetStrength={4} disabled={!fine} wrapperClassName="inline-block">
      <a
        href={href}
        className={cn(
          'group inline-flex h-12 items-center gap-2 rounded-full px-6 text-sm font-medium transition-[background-color,border-color,color,box-shadow] duration-300',
          styles[variant],
          className,
        )}
        {...props}
      >
        {children}
      </a>
    </Magnet>
  )
}
