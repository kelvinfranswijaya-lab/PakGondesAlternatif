// Fungsi pesanan kontak memvalidasi menu dan menghitung informasi pesanan beserta total harga.
import { defaultMenuItems, groupMenuByCategory, readMenu } from './menu-data.js'

// Mengekspor anggota kode agar dapat digunakan berkas lain.
export const menuByCategory = groupMenuByCategory(defaultMenuItems)

// Mengekspor anggota kode agar dapat digunakan berkas lain.
export const menuPrices = Object.fromEntries(
  // Melaksanakan baris logika aplikasi berikut.
  defaultMenuItems.map((item) => [item.name, item.price]),
// Melaksanakan baris logika aplikasi berikut.
)

// Mengekspor anggota kode agar dapat digunakan berkas lain.
export function getMenuByCategory(items = readMenu()) {
  // Mengembalikan hasil dari fungsi atau komponen.
  return groupMenuByCategory(items)
}

// Mengekspor anggota kode agar dapat digunakan berkas lain.
export function createContactOrder({ category, menu, customer, phone, quantity, service, notes }, createdAt = new Date()) {
  // Memilih jalur eksekusi berdasarkan kondisi.
  if (!Number.isInteger(quantity) || quantity < 1) {
    // Melaksanakan proses atau membuat hasil pada baris berikut.
    throw new Error('Jumlah pesanan minimal satu.')
  }

  // Mendeklarasikan nilai konstan yang digunakan dalam logika aplikasi.
  const selectedMenu = readMenu().find((item) => item.category === category && item.name === menu)
  // Memilih jalur eksekusi berdasarkan kondisi.
  if (!selectedMenu) {
    // Melaksanakan proses atau membuat hasil pada baris berikut.
    throw new Error('Menu tidak sesuai dengan kategori yang dipilih.')
  }

  // Mengembalikan hasil dari fungsi atau komponen.
  return {
    // Melaksanakan baris logika aplikasi berikut.
    id: `PG-${createdAt.getTime()}`,
    // Melaksanakan baris logika aplikasi berikut.
    customer: customer.trim(),
    // Melaksanakan baris logika aplikasi berikut.
    phone: phone.trim(),
    // Melaksanakan baris logika aplikasi berikut.
    service,
    // Melaksanakan baris logika aplikasi berikut.
    notes: notes.trim(),
    // Melaksanakan baris logika aplikasi berikut.
    category,
    // Melaksanakan baris logika aplikasi berikut.
    items: [{
      // Melaksanakan baris logika aplikasi berikut.
      id: selectedMenu.id,
      // Melaksanakan baris logika aplikasi berikut.
      name: selectedMenu.name,
      // Melaksanakan baris logika aplikasi berikut.
      price: selectedMenu.price,
      // Melaksanakan baris logika aplikasi berikut.
      quantity,
    // Melaksanakan baris logika aplikasi berikut.
    }],
    // Melaksanakan baris logika aplikasi berikut.
    total: selectedMenu.price * quantity,
    // Melaksanakan baris logika aplikasi berikut.
    status: 'Baru',
    // Melaksanakan baris logika aplikasi berikut.
    createdAt: createdAt.toISOString(),
  }
}
