# Jimmy Maulana --- Portofolio Pribadi 2026

[![English](https://img.shields.io/badge/Language-English-blue)](README.en.md) [![Bahasa Indonesia](https://img.shields.io/badge/Bahasa-Indonesia-red)](README.md)

Portofolio interaktif Jimmy Maulana sebagai web developer dan UI/UX designer.

**[Lihat website](https://jimmy-maulana.vercel.app/)**

![Tampilan awal portofolio](docs/preview.png)

## Fitur

-   Intro animasi logo dan transisi ke hero.
-   Partikel logo yang bereaksi terhadap kursor.
-   ID card gantung yang berayun mengikuti mouse.
-   Galeri proyek dengan animasi saat scroll.
-   Footer interaktif dengan efek mengetik.
-   Tampilan responsif dan dukungan reduced motion.

## Teknologi

| Teknologi | Kegunaan |
| --- | --- |
| [Next.js 15](https://nextjs.org/) | App Router and application framework |
| [React 19](https://react.dev/) | Komponen tampilan |
| [TypeScript 5](https://www.typescriptlang.org/) | Type-safe development |
| [Tailwind CSS](https://tailwindcss.com/) | Styling dan layout dengan utility class |
| CSS | Style khusus, keyframes, dan efek kompleks |
| [GSAP 3](https://gsap.com/) | Intro, ID card, dan transisi |
| GSAP ScrollTrigger / SplitText | Animasi scroll dan teks |
| [@gsap/react](https://www.npmjs.com/package/@gsap/react) | Integrasi GSAP dengan React |
| [Lenis](https://lenis.darkroom.engineering/) | Scroll halus |
| Canvas API | Partikel logo |

## Desain dan aset

-   [Flaticon UIcons](https://www.flaticon.com/uicons) --- ikon menu.
-   [Antonio](https://fonts.google.com/specimen/Antonio) --- judul besar.
-   [Schibsted Grotesk](https://fonts.google.com/specimen/Schibsted+Grotesk) --- teks isi.
-   [Programatório](https://programatorio.com/) --- inspirasi desain interaksi dan animasi web; inspirasi desain interaksi dan animasi web.

## Menjalankan secara lokal

Membutuhkan Node.js 18.18 atau lebih baru (disarankan versi LTS terkini).

``` bash
git clone https://github.com/HarukiDev/myPersonalPortofolio.git
cd myPersonalPortofolio
npm install
npm run dev
```

Buka http://localhost:3000.

``` bash
npm run build
npm start
npm run typecheck
```

## Struktur folder

``` text
app/          Halaman dan gaya global
components/   Komponen tampilan
hooks/        Custom hooks
lib/          Logika animasi dan utilitas
data/         Proyek, pengalaman, dan sertifikat
public/       Gambar dan ikon
```

## Deploy

Deploy otomatis melalui [Vercel](https://vercel.com/) setiap kali push ke GitHub.

## Kontak

-   [GitHub](https://github.com/HarukiDev)
-   [LinkedIn](https://www.linkedin.com/in/jimmy-maulana/)
-   [Email](mailto:jimmymaulana01@gmail.com)
