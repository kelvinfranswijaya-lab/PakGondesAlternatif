// Utilitas ini menentukan status buka atau tutup berdasarkan waktu lokal Asia/Jakarta.
export function isStoreOpen(date = new Date()) {
  // Mendeklarasikan nilai konstan yang digunakan dalam logika aplikasi.
  const parts = new Intl.DateTimeFormat('id-ID', {
    // Melaksanakan baris logika aplikasi berikut.
    timeZone: 'Asia/Jakarta',
    // Melaksanakan baris logika aplikasi berikut.
    hour: '2-digit',
    // Melaksanakan baris logika aplikasi berikut.
    minute: '2-digit',
    // Melaksanakan baris logika aplikasi berikut.
    hourCycle: 'h23',
  // Melaksanakan baris logika aplikasi berikut.
  }).formatToParts(date)
  // Mendeklarasikan nilai konstan yang digunakan dalam logika aplikasi.
  const hour = Number(parts.find((part) => part.type === 'hour')?.value)
  // Mendeklarasikan nilai konstan yang digunakan dalam logika aplikasi.
  const minute = Number(parts.find((part) => part.type === 'minute')?.value)
  // Mendeklarasikan nilai konstan yang digunakan dalam logika aplikasi.
  const time = hour * 60 + minute
  // Mengembalikan hasil dari fungsi atau komponen.
  return time >= 10 * 60 && time < 22 * 60
}
