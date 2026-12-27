# Lilaba Education

Modern editorial website for **Lilaba Education** — a warm, family-like tuition centre for **1st to 10th Standard** (~10 students per mixed batch, 4–6 PM & 6–8 PM, Mon–Sat classes + Sunday tests, AC classrooms, science lab, library, admission welcome kit, and digital student management app), built with React 19, TypeScript, Tailwind CSS v4, and Motion (`motion/react`).

## Highlights

- **Warm Editorial Design System**: Cream paper (`#FAF7F0`), deep botanical green (`#173E30`), marigold gold (`#F2B830`), and terracotta (`#A84321`) paired with Source Serif 4 and Figtree.
- **21st.dev-Inspired Interactive Components**:
  - Refractive SVG **Liquid Glass Buttons** (`forest`, `cream`, `gold`) with pointer-tracking glint
  - **3D Magnetic Tilt Portraits** & scroll-linked hero collage parallax
  - **Interactive Learning Programs Bento** with Motion `layoutId` board filter tabs & syllabus modal
  - **Batch Timings & Weekly Schedule Explorer** with Monthly/Annual savings switch
  - **Cursor-Tracking Spotlight Cards**, **Animated Number Counters**, **Topper Marquee**, and **Floating Quick Enquiry Dock**
  - **Inline & Modal Admission Enquiry Forms** with validation and instant confirmation

## Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run lint
```

All tuition institute details (address, phone, batch timings, fees, reviews, and FAQs) can be customized in `src/data/siteData.ts`.
