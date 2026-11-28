// Utilitas penyimpanan pesanan, format mata uang Rupiah, dan pembuat tautan WhatsApp pesanan.
const ORDER_STORAGE_KEY = 'pakgondes_orders'
export const STORE_WHATSAPP_NUMBER = '6281234567890'

export function readOrders() {
  return JSON.parse(localStorage.getItem(ORDER_STORAGE_KEY) || '[]')
}

export function saveOrders(orders) {
  localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(orders))
}

export function formatRupiah(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount)
}

export function buildWhatsAppOrderUrl(order) {
  const itemLines = order.items
    .map((item) => `- ${item.name} x${item.quantity} (${formatRupiah(item.price * item.quantity)})`)
    .join('\n')
  const lines = [
    `*Pesanan Baru - Ayam Pak Gondesss*`,
    `No. Pesanan: ${order.id}`,
    `Nama: ${order.customer}`,
    `Telepon: ${order.phone}`,
    `Layanan: ${order.service}`,
    '',
    '*Detail Menu:*',
    itemLines,
    '',
    `*Total: ${formatRupiah(order.total)}*`,
  ]
  if (order.notes) {
    lines.push(`Catatan: ${order.notes}`)
  }
  return `https://wa.me/${STORE_WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`
}
