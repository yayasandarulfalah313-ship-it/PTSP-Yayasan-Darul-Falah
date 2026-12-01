# 🚀 PTSP Digital - Portal Aplikasi Terpadu

Website sederhana untuk menampung berbagai link aplikasi perusahaan dalam satu portal yang rapi dan mudah diakses.

## ✨ Fitur
- 🔍 Pencarian aplikasi real-time
- 🏷️ Filter berdasarkan kategori
- 🌙 Dark mode / Light mode
- 📱 Responsif (mobile friendly)
- ⌨️ Keyboard shortcut (`/` untuk search, `Esc` untuk tutup modal)
- 💾 Preferensi tema tersimpan otomatis

## 🚀 Cara Deploy ke GitHub Pages
1. Buat repository baru di GitHub (contoh: `ptsp-digital`)
2. Upload semua file (`index.html`, `style.css`, `script.js`, `README.md`)
3. Buka **Settings** → **Pages**
4. Pilih branch `main` dan folder `/ (root)`
5. Klik **Save** — website Anda live di `https://username.github.io/ptsp-digital`

## ✏️ Cara Menambah Aplikasi
Edit file `script.js`, tambahkan objek baru di array `apps`:
```js
{
    name: "Nama Aplikasi",
    desc: "Deskripsi singkat",
    icon: "🎯",
    url: "https://link-aplikasi.com",
    category: "produktivitas" // atau: keuangan, hr, it, komunikasi, lainnya
}
