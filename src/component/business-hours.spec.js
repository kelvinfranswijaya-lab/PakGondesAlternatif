// Runtime validation coverage for: Jakarta store opening hours.
import { describe, expect, it } from 'vitest'
// Mengimpor dependensi atau modul yang dibutuhkan kode berikut.
import { isStoreOpen } from './business-hours.js'

// Menguji perilaku aplikasi pada skenario yang ditetapkan.
describe('isStoreOpen', () => {
  // Menguji perilaku aplikasi pada skenario yang ditetapkan.
  it('is closed before 10:00 WIB', () => {
    // Memeriksa apakah hasil sesuai harapan pengujian.
    expect(isStoreOpen(new Date('2026-11-09T02:59:00.000Z'))).toBe(false)
  })

  // Menguji perilaku aplikasi pada skenario yang ditetapkan.
  it('opens at 10:00 WIB', () => {
    // Memeriksa apakah hasil sesuai harapan pengujian.
    expect(isStoreOpen(new Date('2026-11-09T03:00:00.000Z'))).toBe(true)
  })

  // Menguji perilaku aplikasi pada skenario yang ditetapkan.
  it('stays open until 21:59 WIB', () => {
    // Memeriksa apakah hasil sesuai harapan pengujian.
    expect(isStoreOpen(new Date('2026-11-09T14:59:00.000Z'))).toBe(true)
  })

  // Menguji perilaku aplikasi pada skenario yang ditetapkan.
  it('closes at 22:00 WIB', () => {
    // Memeriksa apakah hasil sesuai harapan pengujian.
    expect(isStoreOpen(new Date('2026-11-09T15:00:00.000Z'))).toBe(false)
  })
})
