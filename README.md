# Pratham Makwana — Portfolio

A responsive React and Vite portfolio inspired by quynh.moe.

## Run locally

```sh
npm install
npm run dev
```

Open the URL printed by Vite. Use `npm run build` for a production build and `npm run preview` to preview it.

## Layout and interactions

The left panel displays a live India Standard Time radial clock and an invert-color control. Navigation lives inside the right panel. Work displays the animated artwork and selectable focus areas. About and Contact replace the right panel while the clock remains visible. Navigation supports direct links such as `/about`.

The artwork uses Canvas, the clock uses SVG, and transitions use CSS. Three.js is unnecessary for these effects. Inter and JetBrains Mono are bundled locally. Helvetica Now Display is used if installed.

Edit the profile, email, skills and focus areas in `src/main.jsx`. Color tokens and responsive styles are in `src/style.css`. The work entries currently describe technical focus areas and can be replaced with actual project details.
