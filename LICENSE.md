# Lisensi & Ketentuan Proyek

## ProVoice Esports V1 — Landing Page (Jasa Caster & Streaming)

---

## Pembuat / Creator

**Tekno Ogi**  
**Muh Nurkhalis**

- Website: [teknoogi.my.id](https://www.teknoogi.my.id/)
- Kontak: 0877-2007-5446 (WhatsApp)

---

## Lisensi Penggunaan

Template/theme landing page ini dibuat oleh **Tekno Ogi (Muh Nurkhalis)** dan dilisensikan untuk penggunaan komersial maupun non-komersial sesuai ketentuan di bawah.

- **Anda boleh:** menggunakan, memodifikasi, dan mendistribusikan untuk proyek pribadi atau klien.
- **Anda wajib:** menyertakan kredit pembuat (Tekno Ogi / Muh Nurkhalis) di bagian footer atau halaman “About/Credit” jika diminta, atau sesuai kesepakatan pembelian.
- **Dilarang:** mengklaim sebagai pembuat asli template ini atau menjual ulang template ini dalam bentuk yang sama tanpa modifikasi signifikan.

Lisensi ini bersifat **single-project** per pembelian. Untuk penggunaan di banyak proyek atau lisensi extended, hubungi pembuat.

---

## Teknologi yang Digunakan

| Kategori        | Teknologi |
|-----------------|-----------|
| Markup          | HTML5 |
| Styling         | CSS3 (custom properties/variables, Flexbox, Grid) |
| Script          | Vanilla JavaScript (ES5-style, no framework) |
| Font            | Google Fonts (Inter, Rajdhani) |
| Ikon            | Font Awesome 6.x (CDN) |
| Animasi         | AOS (Animate On Scroll) v2.3.1 (CDN) |
| Hosting/Deploy  | Static; dapat di-host di Netlify, Vercel, GitHub Pages, atau server web apa pun |

**Struktur CSS:**

- `root.css` — variabel global, reset, dasar
- `nav.css` — style navigasi
- `index.css` — style section (hero, about, services, pricing, testimoni, FAQ, kontak, footer)
- `responsif.css` — media query (navigasi + section) untuk berbagai device

---

## Cara Penggunaan

### 1. Menjalankan secara lokal

- Buka folder proyek, lalu jalankan `index.html` di browser (double-click atau lewat live server).
- Jika memakai **Live Server** (VS Code): klik kanan `index.html` → “Open with Live Server”.

### 2. Mengganti konten

- **Teks & link:** edit langsung di `index.html` (judul, deskripsi, nomor WA, link sosmed, alamat, dll.).
- **Gambar:** ganti file di `asset/img/` atau ubah path `src` di `index.html` (Logo, Hero-Cover, About-Cover, Back-Service, Back-What Choose, dll.).
- **Warna & font:** ubah variabel di `asset/css/root.css` (mis. `--electric-cyan`, `--midnight-navy`, `--font-header`).

### 3. Menambah / menghapus section

- Tambah atau hapus blok `<section>...</section>` di `index.html`.
- Style section baru bisa ditulis di `index.css`; media query-nya di `responsif.css` jika perlu.

### 4. Deploy ke hosting

- Upload seluruh isi folder (termasuk `asset/`) ke hosting static (Netlify, Vercel, GitHub Pages, cPanel, dll.).
- Pastikan `index.html` ada di root atau path yang di-set sebagai “home”.
- Untuk production, pertimbangkan minify CSS/JS dan optimasi gambar.

### 5. Navigasi & menu

- Link menu mengarah ke `#id` section (contoh: `#beranda`, `#kontak`). Pastikan `id` di setiap `<section>` sesuai dengan `href` di nav.
- Di mobile, menu tampil sebagai drawer; perilaku diatur di `asset/js/nav.js` dan style di `responsif.css`.

---

## Disclaimer

1. **Template “as is”**  
   Template ini disediakan “sebagaimana adanya”. Pembuat tidak menjamin bebas dari bug atau cocok untuk semua kebutuhan. Pengguna bertanggung jawab atas penggunaan dan modifikasi.

2. **Konten & data**  
   Semua teks, gambar, nomor telepon, dan link yang tercantum (termasuk kontak Tekno Ogi) adalah contoh. Pengguna wajib mengganti dengan data sendiri dan memastikan kepatuhan terhadap hukum (privasi, hak cipta, iklan, dll.).

3. **Pihak ketiga**  
   Proyek ini memakai layanan pihak ketiga (Google Fonts, Font Awesome, AOS via CDN). Ketersediaan dan kebijakan mereka mengikuti ketentuan masing-masing. Pembuat tidak mengontrol layanan tersebut.

4. **Kerugian**  
   Pembuat tidak bertanggung jawab atas kerugian langsung/tidak langsung yang timbul dari penggunaan atau ketidakmampuan menggunakan template ini.

---

## Aturan Lainnya

1. **Kredit**  
   Dianjurkan (atau wajib jika disepakati saat pembelian) menyertakan kredit “Template by Tekno Ogi / Muh Nurkhalis” di footer atau halaman credit.

2. **Redistribusi**  
   Mendistribusikan ulang template mentah (tanpa modifikasi signifikan) sebagai produk berbayar atau gratis harus seizin pembuat atau sesuai kesepakatan lisensi.

3. **Modifikasi**  
   Modifikasi bebas untuk keperluan proyek Anda. Hasil modifikasi tetap mengikuti aturan kredit dan redistribusi di atas.

4. **Support**  
   Support teknis atau permintaan custom dilayani sesuai kesepakatan dengan Tekno Ogi (Muh Nurkhalis). Kontak: 0877-2007-5446 atau melalui [teknoogi.my.id](https://www.teknoogi.my.id/).

5. **Perubahan ketentuan**  
   Pembuat berhak mengubah atau menambah ketentuan lisensi dan penggunaan. Untuk versi proyek yang sudah Anda terima, ketentuan yang berlaku adalah yang tercantum pada saat penyerahan/update terakhir dari pembuat.

---

**© 2025 Tekno Ogi (Muh Nurkhalis). All Rights Reserved.**

*Dokumen ini merupakan bagian dari proyek ProVoice Esports V1 — Landing Page Jasa Caster & Streaming.*
