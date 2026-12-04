import { useState } from 'react'
import { cn } from '@/lib/utils'

// Lazy-loaded image with a shimmer placeholder that fades out once loaded.
export function LazyImage({ src, alt, className, imgClassName, ...props }) {
  const [loaded, setLoaded] = useState(false)

  return (
    <div className={cn('relative overflow-hidden', !loaded && 'skeleton', className)}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={cn(
          'h-full w-full object-cover transition-[opacity,transform] duration-700 ease-out',
          loaded ? 'opacity-100' : 'opacity-0',
          imgClassName,
        )}
        {...props}
      />
    </div>
  )
}
