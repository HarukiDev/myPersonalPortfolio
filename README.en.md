# Jimmy Maulana --- Personal Portfolio 2026

[![English](https://img.shields.io/badge/Language-English-blue)](README.en.md) [![Bahasa Indonesia](https://img.shields.io/badge/Bahasa-Indonesia-red)](README.md)

An interactive personal portfolio by Jimmy Maulana, a web developer and UI/UX designer.

**[Live website](https://jimmy-maulana.vercel.app/)**

![Portfolio preview](docs/preview.png)

## Features

-   Animated logo intro and hero transition.
-   Logo particles that react to the cursor.
-   Hanging ID card that swings with mouse movement.
-   Scroll-animated project gallery.
-   Interactive, typewriter-style footer.
-   Responsive layout and reduced-motion support.

## Tech stack

| Technology | Purpose |
| --- | --- |
| [Next.js 15](https://nextjs.org/) | App Router and application framework |
| [React 19](https://react.dev/) | UI components |
| [TypeScript 5](https://www.typescriptlang.org/) | Type-safe development |
| [Tailwind CSS](https://tailwindcss.com/) | Utility-based styling and layouts |
| CSS | Custom styles, keyframes and complex effects |
| [GSAP 3](https://gsap.com/) | Intro, ID card and transitions |
| GSAP ScrollTrigger / SplitText | Scroll and text animations |
| [@gsap/react](https://www.npmjs.com/package/@gsap/react) | GSAP integration with React |
| [Lenis](https://lenis.darkroom.engineering/) | Smooth scrolling |
| Canvas API | Logo particles |

## Design and assets

-   [Flaticon UIcons](https://www.flaticon.com/uicons) --- menu icons.
-   [Antonio](https://fonts.google.com/specimen/Antonio) --- display headings.
-   [Schibsted Grotesk](https://fonts.google.com/specimen/Schibsted+Grotesk) --- body text.
-   [Programatório](https://programatorio.com/) --- design inspiration for web interaction and motion; design inspiration for web interaction and motion.

## Getting started

Requires Node.js 18.18 or newer (a current LTS version is recommended).

``` bash
git clone https://github.com/HarukiDev/myPersonalPortofolio.git
cd myPersonalPortofolio
npm install
npm run dev
```

Open http://localhost:3000.

``` bash
npm run build
npm start
npm run typecheck
```

## Project structure

``` text
app/          Pages and global styles
components/   UI components
hooks/        Custom hooks
lib/          Animation logic and utilities
data/         Projects, experience and certificates
public/       Images and icons
```

## Deployment

Deployed on [Vercel](https://vercel.com/) automatically when changes are pushed to GitHub.

## Contact

-   [GitHub](https://github.com/HarukiDev)
-   [LinkedIn](https://www.linkedin.com/in/jimmy-maulana/)
-   [Email](mailto:jimmymaulana01@gmail.com)
