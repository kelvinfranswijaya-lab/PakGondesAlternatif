// Runtime validation coverage for: printable receipt content.
import { describe, expect, it } from 'vitest'
// Mengimpor dependensi atau modul yang dibutuhkan kode berikut.
import { buildReceiptHtml } from './receipt.js'

// Menguji perilaku aplikasi pada skenario yang ditetapkan.
describe('printable order receipt', () => {
  // Menguji perilaku aplikasi pada skenario yang ditetapkan.
  it('includes customer, purchased items, quantities, and the total', () => {
    // Mendeklarasikan nilai konstan yang digunakan dalam logika aplikasi.
    const html = buildReceiptHtml({
      // Melaksanakan baris logika aplikasi berikut.
      id: 'PG-123',
      // Melaksanakan baris logika aplikasi berikut.
      createdAt: '2026-11-09T14:00:00.000Z',
      // Melaksanakan baris logika aplikasi berikut.
      customer: 'Budi Santoso',
      // Melaksanakan baris logika aplikasi berikut.
      phone: '081234567890',
      // Melaksanakan baris logika aplikasi berikut.
      service: 'Take Away',
      // Melaksanakan baris logika aplikasi berikut.
      notes: '',
      // Melaksanakan baris logika aplikasi berikut.
      items: [{ id: 'ayam', name: 'Nasi Ayam Geprek', price: 30000, quantity: 2 }],
      // Melaksanakan baris logika aplikasi berikut.
      total: 60000,
    })

    // Memeriksa apakah hasil sesuai harapan pengujian.
    expect(html).toContain('Budi Santoso')
    // Memeriksa apakah hasil sesuai harapan pengujian.
    expect(html).toContain('Nasi Ayam Geprek')
    // Memeriksa apakah hasil sesuai harapan pengujian.
    expect(html).toContain('>2</td>')
    // Memeriksa apakah hasil sesuai harapan pengujian.
    expect(html).toMatch(/Rp\s*60\.000/)
    // Memeriksa apakah hasil sesuai harapan pengujian.
    expect(html).toContain('@media print')
  })

  // Menguji perilaku aplikasi pada skenario yang ditetapkan.
  it('escapes user-provided values in the printed document', () => {
    // Mendeklarasikan nilai konstan yang digunakan dalam logika aplikasi.
    const html = buildReceiptHtml({
      // Melaksanakan baris logika aplikasi berikut.
      id: 'PG-123',
      // Melaksanakan baris logika aplikasi berikut.
      createdAt: '2026-11-09T14:00:00.000Z',
      // Melaksanakan baris logika aplikasi berikut.
      customer: '<img src=x onerror=alert(1)>',
      // Melaksanakan baris logika aplikasi berikut.
      phone: '081234567890',
      // Melaksanakan baris logika aplikasi berikut.
      service: 'Take Away',
      // Melaksanakan baris logika aplikasi berikut.
      notes: '',
      // Melaksanakan baris logika aplikasi berikut.
      items: [{ id: 'ayam', name: '<script>alert(1)</script>', price: 30000, quantity: 1 }],
      // Melaksanakan baris logika aplikasi berikut.
      total: 30000,
    })

    // Memeriksa apakah hasil sesuai harapan pengujian.
    expect(html).toContain('&lt;img src=x onerror=alert(1)&gt;')
    // Memeriksa apakah hasil sesuai harapan pengujian.
    expect(html).toContain('&lt;script&gt;alert(1)&lt;/script&gt;')
    // Memeriksa apakah hasil sesuai harapan pengujian.
    expect(html).not.toContain('<script>alert(1)</script>')
  })
})
