# Portfolio

Personal developer portfolio built with React (JavaScript), Vite, Tailwind CSS v4, shadcn/ui,
Motion, React Bits and Lucide icons.

```bash
npm install
npm run dev      # development server
npm run build    # production build in dist/
npm run preview  # serve the production build
```

## Where to put your information

All content lives in `src/data/`. Values marked `TODO` are placeholders.

| File | What to edit |
| --- | --- |
| `profile.js` | Name, initials, email, location, GitHub and LinkedIn URLs, optional CV link and photo |
| `projects.js` | `github` and `demo` URLs for every project (main projects and React apps) |
| `timeline.js` | Education and experience entries |
| `certifications.js` | Your certifications |
| `skills.js` | Skill groups and the logos in the scrolling loop |

### Links

Every project has two empty fields:

```js
github: '', // repository URL
demo: '',   // deployment URL
```

While a field is empty, its button is shown as a dashed "not available yet" button and is not clickable.
As soon as you paste a URL, it becomes a real link.

### Placeholders

Entries with `placeholder: true` (in `timeline.js` and `certifications.js`) are shown during development
with a yellow reminder, and are **hidden in the production build**. Replace them with real content and
remove the `placeholder: true` line.

### Images

- Project covers: `public/covers/*.svg`
- React app screenshots: `public/screens/*.jpg`
- Portrait: put an image in `public/` and set `photo: '/your-photo.jpg'` in `profile.js`

## Structure

```
src/
  components/
    common/      shared pieces (reveal animations, magnetic button, tilt card, cursors, lazy image)
    layout/      navbar and footer
    sections/    hero, about, skills, projects, experience, certifications, contact
    reactbits/   React Bits components (SplitText, RotatingText, LogoLoop, Magnet, SpotlightCard)
    ui/          shadcn/ui components
  data/          all portfolio content
  hooks/         media query, active section and scroll hooks
```

Cursor effects (spotlight, contextual cursor, magnetic buttons, tilt) are turned off on touch devices,
and animations respect the system "reduce motion" setting.
