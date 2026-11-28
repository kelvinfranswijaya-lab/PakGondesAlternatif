// Runtime validation coverage for: cart orders shared with the admin dashboard.
import { afterEach, describe, expect, it, vi } from 'vitest'
// Mengimpor dependensi atau modul yang dibutuhkan kode berikut.
import { readOrders, saveOrders } from './cart-utils.js'

// Menguji perilaku aplikasi pada skenario yang ditetapkan.
describe('order storage', () => {
  // Mendeklarasikan nilai konstan yang digunakan dalam logika aplikasi.
  const storage = new Map()
  // Mendeklarasikan nilai konstan yang digunakan dalam logika aplikasi.
  const localStorageMock = {
    // Melaksanakan baris logika aplikasi berikut.
    getItem: vi.fn((key) => storage.get(key) ?? null),
    // Melaksanakan baris logika aplikasi berikut.
    setItem: vi.fn((key, value) => storage.set(key, String(value))),
    // Melaksanakan baris logika aplikasi berikut.
    removeItem: vi.fn((key) => storage.delete(key)),
    // Melaksanakan baris logika aplikasi berikut.
    clear: vi.fn(() => storage.clear()),
  }

  // Melaksanakan baris logika aplikasi berikut.
  afterEach(() => {
    // Melaksanakan baris logika aplikasi berikut.
    storage.clear()
    // Melaksanakan baris logika aplikasi berikut.
    vi.stubGlobal('localStorage', localStorageMock)
    // Melaksanakan baris logika aplikasi berikut.
    vi.clearAllMocks()
  })

  // Menguji perilaku aplikasi pada skenario yang ditetapkan.
  it('saves orders so the admin dashboard can read them', () => {
    // Melaksanakan baris logika aplikasi berikut.
    vi.stubGlobal('localStorage', localStorageMock)
    // Mendeklarasikan nilai konstan yang digunakan dalam logika aplikasi.
    const orders = [{ id: 'PG-123', customer: 'Pengunjung', items: [], total: 0, status: 'Baru' }]

    // Melaksanakan baris logika aplikasi berikut.
    saveOrders(orders)

    // Memeriksa apakah hasil sesuai harapan pengujian.
    expect(readOrders()).toEqual(orders)
  })

  // Menguji perilaku aplikasi pada skenario yang ditetapkan.
  it('returns an empty list when there are no orders yet', () => {
    // Melaksanakan baris logika aplikasi berikut.
    vi.stubGlobal('localStorage', localStorageMock)

    // Memeriksa apakah hasil sesuai harapan pengujian.
    expect(readOrders()).toEqual([])
  })
})
