// Hook katalog menu memuat menu dan menyinkronkan perubahan dari tab atau penyimpanan browser lain.
import { useEffect, useState } from 'react'
// Mengimpor dependensi atau modul yang dibutuhkan kode berikut.
import { MENU_STORAGE_KEY, readMenu } from './menu-data.js'

// Mengekspor komponen atau nilai utama dari berkas ini.
export default function useMenuCatalog() {
  // Mendeklarasikan nilai konstan yang digunakan dalam logika aplikasi.
  const [menuItems, setMenuItems] = useState(readMenu)

  // Melaksanakan baris logika aplikasi berikut.
  useEffect(() => {
    // Menjalankan fungsi dengan tugas khusus pada baris berikut.
    function syncMenu(event) {
      // Memilih jalur eksekusi berdasarkan kondisi.
      if (event.key === MENU_STORAGE_KEY || event.key === null) {
        // Melaksanakan baris logika aplikasi berikut.
        setMenuItems(readMenu())
      }
    }

    // Berinteraksi dengan elemen atau API browser.
    window.addEventListener('storage', syncMenu)
    // Mengembalikan hasil dari fungsi atau komponen.
    return () => window.removeEventListener('storage', syncMenu)
  // Melaksanakan baris logika aplikasi berikut.
  }, [])

  // Mengembalikan hasil dari fungsi atau komponen.
  return [menuItems, setMenuItems]
}
