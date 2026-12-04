// Placeholder entries (marked `placeholder: true` in the data files) are shown
// during development as reminders to fill them in, and hidden in production builds.
export function visible(items) {
  return import.meta.env.DEV ? items : items.filter((item) => !item.placeholder)
}
