# Pratham Makwana — Portfolio

A responsive React and Vite portfolio inspired by the warm monochrome and orange palette of quynh.moe.

## Run locally

```sh
npm install
npm run dev
```

Open the localhost URL printed by Vite. For a production build, run `npm run build` and `npm run preview`.

## Design and motion

- Reference colors include #070707, #FFF9F7, #E6E1DF, #1A0902, #FEF3EE and #FF5610.
- The reference specifies Helvetica Now Display and JetBrains Mono. This project uses locally bundled Inter and JetBrains Mono. Helvetica Now Display is used if installed on your system.
- The reference is associated with GSAP and Lottie. This implementation uses CSS transitions, SVG for the live clock, and a projected point cloud on HTML Canvas. No Three.js dependency is needed for these effects.
- Select a numbered dial point or use the arrows to change the focus area. The clock shows India Standard Time. The theme preference is saved locally.
- Reduced-motion preferences are respected.

## Content

Edit the `areas` array and profile text in `src/main.jsx`. The work section currently describes focus areas based on the original profile. Replace these with actual project case studies when ready. Styles and color tokens live in `src/style.css`.
