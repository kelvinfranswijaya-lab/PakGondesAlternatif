// Hook ini memudahkan komponen lain mengambil data keranjang dari CartContext.
import { useContext } from 'react'
// Mengimpor dependensi atau modul yang dibutuhkan kode berikut.
import { CartContext } from './cart-context.js'

// Mengekspor anggota kode agar dapat digunakan berkas lain.
export function useCart() {
  // Mendeklarasikan nilai konstan yang digunakan dalam logika aplikasi.
  const cart = useContext(CartContext)
  // Memilih jalur eksekusi berdasarkan kondisi.
  if (!cart) {
    // Melaksanakan proses atau membuat hasil pada baris berikut.
    throw new Error('useCart harus digunakan di dalam CartProvider.')
  }
  // Mengembalikan hasil dari fungsi atau komponen.
  return cart
}
