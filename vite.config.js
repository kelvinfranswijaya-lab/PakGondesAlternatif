// Konfigurasi Vite mengatur plugin React dan base URL agar aplikasi berfungsi di server lokal maupun GitHub Pages.
import react from '@vitejs/plugin-react'
// Mengimpor pembuat konfigurasi Vite.
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Mengaktifkan plugin React pada proses pengembangan dan build.
  plugins: [react()],
  // Menentukan base URL berbeda untuk GitHub Actions dan penggunaan lokal.
  base: process.env.GITHUB_ACTIONS === 'true'
    // Memilih base URL khusus ketika build dijalankan oleh GitHub Actions.
    ? '/Pak-Gondes-React-plus-ADMIN-DAN-Keranjang/'
    // Memilih base URL utama untuk server atau deployment biasa.
    : '/',
// Melengkapi objek konfigurasi Vite berikut.
})
