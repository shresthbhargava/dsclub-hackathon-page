# Data Science Club | VIT Bhopal

A fully-featured, single-page event landing page built for the Data Science Club at VIT Bhopal University. The design embraces a loud, playful, retro-poster aesthetic — deliberately avoiding the "minimalist SaaS" look to feel handcrafted, chaotic, and community-run.

## Design Concept
- **Palette**: Warm Cream (`#F3E9D8`), Burnt Orange (`#E8622C`), Golden Yellow (`#F0A500`), Hot Pink (`#F2529E`), Coral Red (`#E8432F`), and Near-Black Ink (`#201A14`).
- **Typography**: Chunky 70s poster lettering (**Shrikhand**) for headlines, clean geometric sans (**Outfit**) for body text, and handwritten script (**Caveat**) for playful accents.
- **Texture**: A subtle static grain/noise overlay across the entire body to mimic a physical risograph print.

## Implemented Features

1. **Big Interactive Custom Cursor**
   Replaces the default system cursor with a vibrant dot that dynamically tracks mouse movement. When hovering over interactive elements (links, buttons, form inputs), it scales up, changes color, and blends into the background for a premium feel.

2. **Reactive "Googly Eyes"**
   The mascot elements (the sun badge in the hero section and the giant sun in the footer) feature custom-built googly eyes that calculate the exact angle and distance of your mouse cursor and track it continuously across the screen.

3. **Retro Ticking Countdown Timer**
   A bold, stylized ticking clock prominently displayed in the Hero section, building hype for the next major event.

4. **Parallax Rainbow Arcs**
   Concentric, multi-colored arc motifs anchor the corners of major sections. These arcs use scroll-linked parallax to move at a slightly different rate than the foreground, creating a layered 3D depth effect.

5. **Auto-Scrolling Infinite Marquee**
   A horizontal band that continuously loops tech-stack keywords. It automatically pauses the scrolling animation when a user hovers over it.

6. **Interactive Schedule Timeline**
   A vertical timeline where event nodes seamlessly slide into view using staggered spring animations as the user scrolls down the page.

7. **Frontend Form Validation**
   A fully styled registration form that validates user input in real-time. It catches empty required fields and invalid email formats, displaying custom error states and messages before revealing a success animation upon valid submission.

8. **Reduced Motion Support**
   Built with accessibility in mind. `prefers-reduced-motion` is respected across Framer Motion components to disable intense overshoots and continuous floating loops for users who prefer calmer interfaces.

## Tech Stack
- **React 19 + Vite**
- **Framer Motion**: Powering all scroll reveals, parallax effects, hover springs, and the custom cursor.
- **Vanilla CSS**: A custom design token system built without UI frameworks to ensure complete control over the unique aesthetic.

## Running Locally

```bash
npm install
npm run dev       # Starts server at http://localhost:5173
```

## Building for Production

```bash
npm run build      # Outputs optimized build to /dist
npm run preview    # Serve the production build locally
```
