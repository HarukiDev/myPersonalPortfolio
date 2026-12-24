# Portofolio Jimmy Maulana
 
Portofolio pribadi saya sebagai web developer dan UI/UX designer, dengan intro animasi, partikel logo, dan ID card gantung yang interaktif.
 
![Tampilan awal portofolio](docs/preview.png)
 
## Fitur
 
- Intro animasi: logo digambar, nama muncul, lalu logo menyatu dengan hero
- Partikel dari pecahan logo yang bereaksi terhadap kursor
- ID card yang berayun mengikuti gerakan mouse
- Galeri proyek dengan animasi saat scroll
- Nama di footer yang mengetik sendiri dan interaktif per huruf
- Responsif, dan menghormati pengaturan *reduce motion*
 
## Teknologi
 
### Framework dan bahasa
 
| Nama | Dipakai untuk |
| --- | --- |
| [Next.js 15](https://nextjs.org) (App Router) | Framework utama dan routing |
| [React 19](https://react.dev) | Membangun komponen |
| [TypeScript 5](https://www.typescriptlang.org) | Penulisan kode dengan pengecekan tipe |
| CSS | Gaya, layout responsif, dan sebagian animasi |
| [Tailwind CSS](https://tailwindcss.com/) | Utility classes untuk layout dan styling komponen |
 
### Library dan animasi
 
| Nama | Dipakai untuk |
| --- | --- |
| [GSAP 3](https://gsap.com) | Animasi intro, ID card, dan transisi halaman |
| GSAP ScrollTrigger | Animasi yang mengikuti scroll |
| GSAP SplitText | Animasi teks per huruf, kata, dan baris |
| [@gsap/react](https://www.npmjs.com/package/@gsap/react) | Menghubungkan GSAP dengan React |
| [Lenis](https://lenis.darkroom.engineering) | Smooth scroll |
| Canvas API | Partikel logo |
 
### Desain dan aset
 
| Nama | Dipakai untuk |
| --- | --- |
| [Flaticon UIcons](https://www.flaticon.com/uicons) | Ikon menu dan tutup |
| [Antonio](https://fonts.google.com/specimen/Antonio) | Font judul besar |
| [Schibsted Grotesk](https://fonts.google.com/specimen/Schibsted+Grotesk) | Font isi |
 
### Deploy
 
[Vercel](https://vercel.com), otomatis setiap kali push ke GitHub.
 
## Menjalankan di lokal
 
Butuh Node.js 18.18 atau lebih baru.
 
```bash
git clone https://github.com/HarukiDev/myPersonalPortofolio.git
cd myPersonalPortofolio
npm install
npm run dev
```
 
Buka http://localhost:3000.
 
Perintah lain: `npm run build` untuk build produksi, `npm start` untuk menjalankan hasilnya, dan `npm run typecheck` untuk cek tipe.
 
## Struktur folder
 
| Folder | Isi |
| --- | --- |
| `app/` | Halaman dan gaya global |
| `components/` | Komponen tampilan |
| `hooks/`, `lib/` | Logika animasi dan utilitas |
| `data/` | Konten: proyek, pengalaman, sertifikat |
| `public/` | Gambar dan ikon |
 
## Kontak
 
- GitHub: [HarukiDev](https://github.com/HarukiDev)
- LinkedIn: [Jimmy Maulana](https://www.linkedin.com/in/jimmy-maulana/)
- Email: jimmymaulana01@gmail.com
 
## Kredit
 
Ikon oleh [Flaticon UIcons](https://www.flaticon.com/uicons).
 
## Referensi desain

- [Programatório](https://programatorio.com/) — referensi untuk pendekatan desain web dan interaksi.
