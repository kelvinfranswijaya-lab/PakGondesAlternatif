// Sumber data menu: kategori, label, daftar awal, validasi, penyimpanan, dan pembuatan ID unik.
export const MENU_STORAGE_KEY = 'pakgondes_menu'

// Mengekspor anggota kode agar dapat digunakan berkas lain.
export const menuCategories = [
  // Melaksanakan baris logika aplikasi berikut.
  'Paket Spesial',
  // Melaksanakan baris logika aplikasi berikut.
  'Paket Nasi',
  // Melaksanakan baris logika aplikasi berikut.
  'Paket Indomie',
  // Melaksanakan baris logika aplikasi berikut.
  'Ala Carte & Cemilan',
  // Melaksanakan baris logika aplikasi berikut.
  'Aneka Minuman',
]

// Mengekspor anggota kode agar dapat digunakan berkas lain.
export const menuCategoryLabels = {
  // Melaksanakan baris logika aplikasi berikut.
  'Paket Spesial': 'Paket Spesial',
  // Melaksanakan baris logika aplikasi berikut.
  'Paket Nasi': 'Paket Nasi',
  // Melaksanakan baris logika aplikasi berikut.
  'Paket Indomie': 'Paket Indomie',
  // Melaksanakan baris logika aplikasi berikut.
  'Ala Carte & Cemilan': 'Ala Carte',
  // Melaksanakan baris logika aplikasi berikut.
  'Aneka Minuman': 'Minuman',
}

// Mengekspor anggota kode agar dapat digunakan berkas lain.
export const defaultMenuItems = [
  // Melaksanakan baris logika aplikasi berikut.
  { id: 'nasi-ayam-geprek-sambal-gondes', category: 'Paket Nasi', name: 'Nasi Ayam Geprek Sambal Gondes', price: 30000, description: 'Nasi putih pulen, ayam crispy geprek berlumur sambal gondes ulek dadakan, lalapan segar.', image: 'geprek-gondes.jpg' },
  // Melaksanakan baris logika aplikasi berikut.
  { id: 'nasi-ayam-goreng-sambal-kampoeng', category: 'Paket Nasi', name: 'Nasi Ayam Goreng Sambal Kampoeng', price: 30000, description: 'Nasi + ayam goreng rempah gurih, taburan kremesan garing, sambal terasi matang khas Semarang.', image: 'sambal-kampoeng.jpg' },
  // Melaksanakan baris logika aplikasi berikut.
  { id: 'nasi-ayam-goreng-kalasan', category: 'Paket Nasi', name: 'Nasi Ayam Goreng Kalasan', price: 36000, description: 'Nasi + ayam goreng 1/4 ekor ungkep bumbu kalasan manis gurih, kremes, sambal & lalap.', image: 'kalasan.jpg' },
  // Melaksanakan baris logika aplikasi berikut.
  { id: 'nasi-ayam-geprek-mozarella-sambal-gondes', category: 'Paket Nasi', name: 'Nasi Ayam Geprek Mozarella Sambal Gondes', price: 38000, description: 'Nasi hangat, ayam geprek sambal gondes dengan lelehan keju mozarella berlimpah.', image: 'geprek-mozarella.jpg' },
  // Melaksanakan baris logika aplikasi berikut.
  { id: 'nasi-ayam-sambal-matah', category: 'Paket Nasi', name: 'Nasi Ayam Sambal Matah', price: 34000, description: 'Nasi putih dan ayam crispy dengan irisan bawang merah, serai, cabai rawit, minyak kelapa.', image: 'sambal-matah.jpg' },
  // Melaksanakan baris logika aplikasi berikut.
  { id: 'nasi-goreng-kampoeng', category: 'Paket Nasi', name: 'Nasi Goreng Kampoeng', price: 29000, description: 'Nasi goreng aroma wajan rempah tradisional, suwiran ayam, pilihan telur ceplok/dadar.', image: 'nasi-goreng.jpg' },
  // Melaksanakan baris logika aplikasi berikut.
  { id: 'indomie-ayam-geprek-sambal-gondes', category: 'Paket Indomie', name: 'Indomie Ayam Geprek Sambal Gondes', price: 25000, description: 'Indomie goreng atau kuah bersama 1 potong ayam geprek berlumur sambal.', image: 'indomie.jpg' },
  // Melaksanakan baris logika aplikasi berikut.
  { id: 'indomie-telor-ceplok-dadar', category: 'Paket Indomie', name: 'Indomie Telor Ceplok / Dadar', price: 18000, description: 'Indomie goreng / kuah dengan sawi hijau segar dan telur ceplok atau dadar.' },
  // Melaksanakan baris logika aplikasi berikut.
  { id: 'indomie-saja', category: 'Paket Indomie', name: 'Indomie Saja', price: 12000, description: 'Indomie goreng atau kuah dengan sentuhan sambal cabai geprek khas Pak Gondesss.' },
  // Melaksanakan baris logika aplikasi berikut.
  { id: 'indomie-ayam-geprek-mozzarella-sambal-gondes', category: 'Paket Indomie', name: 'Indomie Ayam Geprek Mozzarella Sambal Gondes', price: 39000, description: 'Indomie goreng, ayam geprek pedas, dan lelehan keju mozzarella legit.' },
  // Melaksanakan baris logika aplikasi berikut.
  { id: 'ayam-geprek-sambal-gondes', category: 'Ala Carte & Cemilan', name: 'Ayam Geprek Sambal Gondes', price: 25000, description: '1 porsi ayam geprek gurih garing tanpa nasi, level pedas 1 sampai 5.' },
  // Melaksanakan baris logika aplikasi berikut.
  { id: 'ayam-goreng-sambal-kampoeng', category: 'Ala Carte & Cemilan', name: 'Ayam Goreng Sambal Kampoeng', price: 25000, description: '1 potong ayam goreng bumbu kuning dengan kremes dan sambal kampoeng.' },
  // Melaksanakan baris logika aplikasi berikut.
  { id: 'ayam-goreng-kalasan', category: 'Ala Carte & Cemilan', name: 'Ayam Goreng Kalasan', price: 32000, description: 'Ayam 1/4 ekor ungkep santan gula jawa, gurih manis empuk sampai ke tulang.' },
  // Melaksanakan baris logika aplikasi berikut.
  { id: 'terong-crispy-geprek', category: 'Ala Carte & Cemilan', name: 'Terong Crispy Geprek', price: 12000, description: 'Irisan terong berlapis tepung renyah digeprek dengan cabai rawit merah.' },
  // Melaksanakan baris logika aplikasi berikut.
  { id: 'jamur-crispy', category: 'Ala Carte & Cemilan', name: 'Jamur Crispy', price: 13000, description: 'Jamur tiram segar dibalut tepung berbumbu, digoreng kering renyah.' },
  // Melaksanakan baris logika aplikasi berikut.
  { id: 'telor-ceplok-dadar', category: 'Ala Carte & Cemilan', name: 'Telor Ceplok / Dadar', price: 8000, description: 'Telur ayam negeri, ceplok (mata sapi) atau dadar daun bawang.' },
  // Melaksanakan baris logika aplikasi berikut.
  { id: 'nasi-putih-pulen', category: 'Ala Carte & Cemilan', name: 'Nasi Putih Pulen', price: 8000, description: 'Nasi putih hangat dari beras premium, porsi melimpah.' },
  // Melaksanakan baris logika aplikasi berikut.
  { id: 'krupuk-gendar-kerung', category: 'Ala Carte & Cemilan', name: 'Krupuk Gendar / Kerung', price: 3000, description: 'Kerupuk tradisional khas Jawa Tengah dari beras, renyah dan gurih.' },
  // Melaksanakan baris logika aplikasi berikut.
  { id: 'es-teh-manis-jumbo', category: 'Aneka Minuman', name: 'Es Teh Manis Jumbo', price: 6000, description: 'Teh melati wangi dengan gula pasir murni, disajikan dingin.', image: 'es-teh.jpg' },
  // Melaksanakan baris logika aplikasi berikut.
  { id: 'nutrisari-jeruk', category: 'Aneka Minuman', name: 'Nutrisari Jeruk', price: 8000, description: 'Nutrisari rasa jeruk peras dingin.' },
  // Melaksanakan baris logika aplikasi berikut.
  { id: 'es-milo', category: 'Aneka Minuman', name: 'Es Milo', price: 12000, description: 'Susu malt cokelat Milo kental, disajikan dingin.' },
  // Melaksanakan baris logika aplikasi berikut.
  { id: 'air-mineral-botol-600ml', category: 'Aneka Minuman', name: 'Air Mineral Botol 600ml', price: 5000, description: 'Air mineral kemasan praktis (tersedia dingin dan suhu ruang).' },
]

// Mengekspor anggota kode agar dapat digunakan berkas lain.
export function readMenu() {
  // Mendeklarasikan nilai konstan yang digunakan dalam logika aplikasi.
  const savedMenu = localStorage.getItem(MENU_STORAGE_KEY)
  // Memilih jalur eksekusi berdasarkan kondisi.
  if (savedMenu === null) return defaultMenuItems

  // Mendeklarasikan nilai konstan yang digunakan dalam logika aplikasi.
  const items = JSON.parse(savedMenu)
  // Memilih jalur eksekusi berdasarkan kondisi.
  if (!Array.isArray(items) || items.some((item) => (
    // Melaksanakan baris logika aplikasi berikut.
    !item
    // Melaksanakan baris logika aplikasi berikut.
    || typeof item.id !== 'string'
    // Melaksanakan baris logika aplikasi berikut.
    || typeof item.name !== 'string'
    // Melaksanakan baris logika aplikasi berikut.
    || !menuCategories.includes(item.category)
    // Melaksanakan baris logika aplikasi berikut.
    || !Number.isInteger(item.price)
    // Melaksanakan baris logika aplikasi berikut.
    || item.price < 0
    // Melaksanakan baris logika aplikasi berikut.
    || typeof item.description !== 'string'
  // Melaksanakan baris logika aplikasi berikut.
  ))) {
    // Melaksanakan proses atau membuat hasil pada baris berikut.
    throw new Error('Data menu tersimpan tidak valid.')
  }
  // Mengembalikan hasil dari fungsi atau komponen.
  return items
}

// Mengekspor anggota kode agar dapat digunakan berkas lain.
export function saveMenu(items) {
  // Melaksanakan baris logika aplikasi berikut.
  localStorage.setItem(MENU_STORAGE_KEY, JSON.stringify(items))
}

// Mengekspor anggota kode agar dapat digunakan berkas lain.
export function groupMenuByCategory(items) {
  // Mengembalikan hasil dari fungsi atau komponen.
  return Object.fromEntries(menuCategories.map((category) => [
    // Melaksanakan baris logika aplikasi berikut.
    category,
    // Melaksanakan baris logika aplikasi berikut.
    items.filter((item) => item.category === category).map((item) => item.name),
  // Melaksanakan baris logika aplikasi berikut.
  ]))
}

// Mengekspor anggota kode agar dapat digunakan berkas lain.
export function createMenuId(name) {
  // Mendeklarasikan nilai konstan yang digunakan dalam logika aplikasi.
  const slug = name.toLocaleLowerCase('id-ID')
    // Melaksanakan baris logika aplikasi berikut.
    .normalize('NFD')
    // Melaksanakan baris logika aplikasi berikut.
    .replace(/[\u0300-\u036f]/g, '')
    // Melaksanakan baris logika aplikasi berikut.
    .replace(/[^a-z0-9]+/g, '-')
    // Melaksanakan baris logika aplikasi berikut.
    .replace(/^-|-$/g, '')
  // Mengembalikan hasil dari fungsi atau komponen.
  return `menu-${slug}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
}

export function sortMenuItems(items, sortBy = 'default') {
  const copy = [...items]
  if (sortBy === 'price-asc') return copy.sort((a, b) => a.price - b.price)
  if (sortBy === 'price-desc') return copy.sort((a, b) => b.price - a.price)
  if (sortBy === 'name-asc') return copy.sort((a, b) => a.name.localeCompare(b.name, 'id-ID'))
  if (sortBy === 'name-desc') return copy.sort((a, b) => b.name.localeCompare(a.name, 'id-ID'))
  return copy
}
