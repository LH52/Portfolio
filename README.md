# Louay Helou's portfolio

React, TypeScript and Vite, with Three.js for the 3D scenes and Framer Motion for animation.

```bash
npm install
npm run dev            # http://localhost:5173
npm run dev -- --host  # also open it from a phone on the same Wi-Fi
npm run build          # production files in dist/
```

## Contact form

Copy `.env.example` to `.env.local` and add your Web3Forms key, then restart `npm run dev`.

## Hosting

`npm run build` then `npm start` serves the site from `server.js`. `render.yaml` holds the Render settings.

## Where to change things

| What | File |
| --- | --- |
| Jobs, education and links | `src/data/content.ts` |
| Skills and the sentence shown for each | `src/data/skills.ts` |
| Project text | `src/sections/Projects.tsx` |
| Project demos | `src/demos/` |
| Colors and type | top of `src/index.css` |
| Industry tabs on the landing screen | `src/data/industries.ts` |
| 3D scenes | `src/scene/` |

Skill icons are from [Devicon](https://devicon.dev) (MIT). Company logos belong to their owners.
