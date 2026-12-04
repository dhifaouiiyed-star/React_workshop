// Small dev-only hint shown on placeholder content.
export function PlaceholderNote({ file }) {
  if (!import.meta.env.DEV) return null
  return (
    <p className="mt-3 font-mono text-[11px] text-amber-300/80">
      Placeholder: edit in src/data/{file} (hidden in production build)
    </p>
  )
}
