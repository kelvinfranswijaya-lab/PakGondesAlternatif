// Utilitas ini menentukan status buka atau tutup berdasarkan waktu lokal Asia/Jakarta.
export function isStoreOpen(date = new Date()) {
  const parts = new Intl.DateTimeFormat('id-ID', {
    timeZone: 'Asia/Jakarta',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date)
  const hour = Number(parts.find((part) => part.type === 'hour')?.value)
  const minute = Number(parts.find((part) => part.type === 'minute')?.value)
  const time = hour * 60 + minute
  return time >= 10 * 60 && time < 22 * 60
}
