// Runtime validation coverage for: category-specific contact form menu options.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
// Mengimpor dependensi atau modul yang dibutuhkan kode berikut.
import { createContactOrder, getMenuByCategory, menuByCategory } from './order-menu.js'
// Mengimpor dependensi atau modul yang dibutuhkan kode berikut.
import { defaultMenuItems, saveMenu } from './menu-data.js'

// Menguji perilaku aplikasi pada skenario yang ditetapkan.
describe('contact order menu categories', () => {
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
  beforeEach(() => {
    // Melaksanakan baris logika aplikasi berikut.
    vi.stubGlobal('localStorage', localStorageMock)
  })

  // Melaksanakan baris logika aplikasi berikut.
  afterEach(() => {
    // Melaksanakan baris logika aplikasi berikut.
    storage.clear()
    // Melaksanakan baris logika aplikasi berikut.
    vi.unstubAllGlobals()
    // Melaksanakan baris logika aplikasi berikut.
    vi.clearAllMocks()
  })

  // Menguji perilaku aplikasi pada skenario yang ditetapkan.
  it('only offers rice meals in the Paket Nasi category', () => {
    // Memeriksa apakah hasil sesuai harapan pengujian.
    expect(menuByCategory['Paket Nasi']).toContain('Nasi Ayam Geprek Sambal Gondes')
    // Memeriksa apakah hasil sesuai harapan pengujian.
    expect(menuByCategory['Paket Nasi'].some((menu) => menu.includes('Indomie'))).toBe(false)
    // Memeriksa apakah hasil sesuai harapan pengujian.
    expect(menuByCategory['Paket Nasi'].some((menu) => menu.includes('Es Teh'))).toBe(false)
  })

  // Menguji perilaku aplikasi pada skenario yang ditetapkan.
  it('only offers drinks in the Aneka Minuman category', () => {
    // Memeriksa apakah hasil sesuai harapan pengujian.
    expect(menuByCategory['Aneka Minuman']).toContain('Es Teh Manis Jumbo')
    // Memeriksa apakah hasil sesuai harapan pengujian.
    expect(menuByCategory['Aneka Minuman'].some((menu) => menu.includes('Ayam'))).toBe(false)
    // Memeriksa apakah hasil sesuai harapan pengujian.
    expect(menuByCategory['Aneka Minuman'].some((menu) => menu.includes('Indomie'))).toBe(false)
  })

  // Menguji perilaku aplikasi pada skenario yang ditetapkan.
  it('creates a local order with the selected category and correct total', () => {
    // Mendeklarasikan nilai konstan yang digunakan dalam logika aplikasi.
    const order = createContactOrder({
      // Melaksanakan baris logika aplikasi berikut.
      category: 'Paket Nasi',
      // Melaksanakan baris logika aplikasi berikut.
      menu: 'Nasi Ayam Geprek Sambal Gondes',
      // Melaksanakan baris logika aplikasi berikut.
      customer: ' Budi Santoso ',
      // Melaksanakan baris logika aplikasi berikut.
      phone: ' 081234567890 ',
      // Melaksanakan baris logika aplikasi berikut.
      quantity: 2,
      // Melaksanakan baris logika aplikasi berikut.
      service: 'Take Away',
      // Melaksanakan baris logika aplikasi berikut.
      notes: ' Pedas level 3 ',
    // Melaksanakan baris logika aplikasi berikut.
    }, new Date('2026-11-09T14:00:00.000Z'))

    // Memeriksa apakah hasil sesuai harapan pengujian.
    expect(order.category).toBe('Paket Nasi')
    // Memeriksa apakah hasil sesuai harapan pengujian.
    expect(order.items[0].name).toBe('Nasi Ayam Geprek Sambal Gondes')
    // Memeriksa apakah hasil sesuai harapan pengujian.
    expect(order.items[0].quantity).toBe(2)
    // Memeriksa apakah hasil sesuai harapan pengujian.
    expect(order.total).toBe(60000)
    // Memeriksa apakah hasil sesuai harapan pengujian.
    expect(order.customer).toBe('Budi Santoso')
    // Memeriksa apakah hasil sesuai harapan pengujian.
    expect(order.notes).toBe('Pedas level 3')
    // Memeriksa apakah hasil sesuai harapan pengujian.
    expect(order.status).toBe('Baru')
  })

  // Menguji perilaku aplikasi pada skenario yang ditetapkan.
  it('rejects a menu that does not belong to the selected category', () => {
    // Memeriksa apakah hasil sesuai harapan pengujian.
    expect(() => createContactOrder({
      // Melaksanakan baris logika aplikasi berikut.
      category: 'Paket Nasi',
      // Melaksanakan baris logika aplikasi berikut.
      menu: 'Es Teh Manis Jumbo',
      // Melaksanakan baris logika aplikasi berikut.
      customer: 'Budi Santoso',
      // Melaksanakan baris logika aplikasi berikut.
      phone: '081234567890',
      // Melaksanakan baris logika aplikasi berikut.
      quantity: 1,
      // Melaksanakan baris logika aplikasi berikut.
      service: 'Take Away',
      // Melaksanakan baris logika aplikasi berikut.
      notes: '',
    // Melaksanakan baris logika aplikasi berikut.
    })).toThrow('Menu tidak sesuai dengan kategori yang dipilih.')
  })

  // Menguji perilaku aplikasi pada skenario yang ditetapkan.
  it('uses newly saved menu items and prices when making website orders', () => {
    // Mendeklarasikan nilai konstan yang digunakan dalam logika aplikasi.
    const newMenu = {
      // Melaksanakan baris logika aplikasi berikut.
      id: 'menu-es-kopi-123',
      // Melaksanakan baris logika aplikasi berikut.
      category: 'Aneka Minuman',
      // Melaksanakan baris logika aplikasi berikut.
      name: 'Es Kopi Susu',
      // Melaksanakan baris logika aplikasi berikut.
      price: 15000,
      // Melaksanakan baris logika aplikasi berikut.
      description: 'Kopi susu dingin.',
    }
    // Melaksanakan baris logika aplikasi berikut.
    saveMenu([...defaultMenuItems, newMenu])

    // Memeriksa apakah hasil sesuai harapan pengujian.
    expect(getMenuByCategory()['Aneka Minuman']).toContain('Es Kopi Susu')
    // Mendeklarasikan nilai konstan yang digunakan dalam logika aplikasi.
    const order = createContactOrder({
      // Melaksanakan baris logika aplikasi berikut.
      category: 'Aneka Minuman',
      // Melaksanakan baris logika aplikasi berikut.
      menu: 'Es Kopi Susu',
      // Melaksanakan baris logika aplikasi berikut.
      customer: 'Nadia',
      // Melaksanakan baris logika aplikasi berikut.
      phone: '081234567890',
      // Melaksanakan baris logika aplikasi berikut.
      quantity: 2,
      // Melaksanakan baris logika aplikasi berikut.
      service: 'Take Away',
      // Melaksanakan baris logika aplikasi berikut.
      notes: '',
    })
    // Memeriksa apakah hasil sesuai harapan pengujian.
    expect(order.items[0].price).toBe(15000)
    // Memeriksa apakah hasil sesuai harapan pengujian.
    expect(order.total).toBe(30000)
  })

  // Menguji perilaku aplikasi pada skenario yang ditetapkan.
  it('lets the website order a package added from the dashboard catalog', () => {
    // Mendeklarasikan nilai konstan yang digunakan dalam logika aplikasi.
    const packageItem = {
      // Melaksanakan baris logika aplikasi berikut.
      id: 'menu-paket-hemat-123',
      // Melaksanakan baris logika aplikasi berikut.
      category: 'Paket Spesial',
      // Melaksanakan baris logika aplikasi berikut.
      name: 'Paket Hemat Berdua',
      // Melaksanakan baris logika aplikasi berikut.
      price: 50000,
      // Melaksanakan baris logika aplikasi berikut.
      description: 'Dua porsi ayam dan dua minuman.',
    }
    // Melaksanakan baris logika aplikasi berikut.
    saveMenu([...defaultMenuItems, packageItem])

    // Memeriksa apakah hasil sesuai harapan pengujian.
    expect(getMenuByCategory()['Paket Spesial']).toContain(packageItem.name)
    // Mendeklarasikan nilai konstan yang digunakan dalam logika aplikasi.
    const order = createContactOrder({
      // Melaksanakan baris logika aplikasi berikut.
      category: 'Paket Spesial',
      // Melaksanakan baris logika aplikasi berikut.
      menu: packageItem.name,
      // Melaksanakan baris logika aplikasi berikut.
      customer: 'Nadia',
      // Melaksanakan baris logika aplikasi berikut.
      phone: '081234567890',
      // Melaksanakan baris logika aplikasi berikut.
      quantity: 1,
      // Melaksanakan baris logika aplikasi berikut.
      service: 'Take Away',
      // Melaksanakan baris logika aplikasi berikut.
      notes: '',
    })
    // Memeriksa apakah hasil sesuai harapan pengujian.
    expect(order.items[0].id).toBe(packageItem.id)
    // Memeriksa apakah hasil sesuai harapan pengujian.
    expect(order.total).toBe(50000)
  })
})
