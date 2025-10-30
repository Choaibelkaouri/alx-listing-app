# ALX Listing App

A modern scaffold for an Airbnb-style listing page using **Next.js (Pages Router)**, **TypeScript**, **TailwindCSS**, and **ESLint**. This milestone sets a solid base: clean structure, reusable components, typed interfaces, and asset organization.

## Milestone 1 Summary
- Scaffold Next.js app (`--no-app-router`, `--no-src-dir`).
- Enable TypeScript + ESLint + TailwindCSS.
- Create reusable `Card` and `Button` components.
- Centralize types in `interfaces/` and constants/sample data in `constants/`.
- Place assets under `public/assets/`.
- Keep Tailwind config minimal; strip `styles/globals.css` to tailwind directives only.

## Commands (scaffold + run)
```bash
# Create the app
npx create-next-app@latest alx-listing-app --typescript --tailwind --eslint --no-app-router --no-src-dir

# (Then replace/add the files in this archive into the project root)
# Install deps and run
npm install
npm run dev
# open http://localhost:3000
```

## Folder Structure
```
alx-listing-app/
├─ pages/
│  └─ index.tsx
├─ components/
│  └─ common/
│     ├─ Button.tsx
│     └─ Card.tsx
├─ interfaces/
│  └─ index.ts
├─ constants/
│  └─ index.ts
├─ public/
│  └─ assets/
│     ├─ placeholder.jpg
│     ├─ sample-1.jpg
│     ├─ sample-2.jpg
│     └─ sample-3.jpg
├─ styles/
│  └─ globals.css
├─ tailwind.config.js
└─ README.md
```

## Notes
- Pages Router is used intentionally; App Router disabled.
- Default import alias unchanged.
- No `src/` folder per requirements.
- Replace sample images with real exports from your Figma mockup when ready.
