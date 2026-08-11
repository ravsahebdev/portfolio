# Ravsaheb Vagre — Portfolio

React + Tailwind CSS v4 + GSAP replica of the provided design.

## Setup

```bash
npm install
npm run dev       # local dev server
npm run build     # production build (outputs to dist/)
npm run preview   # preview the production build
```

## Stack
- React 19 + Vite
- Tailwind CSS v4 (via @tailwindcss/postcss)
- GSAP + ScrollTrigger for load-in and scroll-reveal animations
- lucide-react for icons

## Structure
```
src/
  components/
    Navbar.jsx
    Hero.jsx
    StatsBar.jsx
    About.jsx
    Skills.jsx
    Projects.jsx
    Testimonials.jsx
    CTA.jsx
    Footer.jsx
  App.jsx        # GSAP timelines + section composition
  index.css      # Tailwind import + theme tokens
```

## Notes
- Replace the placeholder profile portrait in `Hero.jsx` with a real photo by dropping it into `public/` and swapping the gradient circle for an `<img>`.
- Update contact details, project links, and testimonial content in the respective component files.
