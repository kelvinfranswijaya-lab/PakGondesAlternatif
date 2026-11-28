/**
 * admin.jsx - halaman ADMIN (?page=admin): login + dashboard AdminLTE berbasis tab.
 * Kemampuan: ringkasan analitik nyata, lihat & cari pesanan, ubah status, tambah/edit/hapus menu + status stok & foto.
 * CATATAN: semua data tersimpan di localStorage browser (tanpa server), dan login hanya demo.
 */
import { useEffect, useState } from 'react'
import 'admin-lte/dist/js/adminlte.esm.js'
import adminLteStylesheet from 'admin-lte/dist/css/adminlte.css?url'
import { formatRupiah, readOrders, saveOrders } from './cart-utils.js'
import { createMenuId, menuCategories, saveMenu, sortMenuItems } from './menu-data.js'
import { imageUrl } from './media.js'
import { handleSpaLinkClick, pageUrl } from './navigation.js'
import useMenuCatalog from './use-menu-catalog.js'

const ADMIN_EMAIL = 'admin@pakgondes.local'
const ADMIN_PASSWORD = 'GondesDemo2025!'
const AUTH_STORAGE_KEY = 'pakgondes_admin_authenticated'
const orderStatuses = ['Baru', 'Menunggu konfirmasi', 'Diproses', 'Selesai', 'Dibatalkan']

const statusBadgeClass = {
  Baru: 'text-bg-primary',
  'Menunggu konfirmasi': 'text-bg-warning',
  Diproses: 'text-bg-info',
  Selesai: 'text-bg-success',
  Dibatalkan: 'text-bg-secondary',
}

const availableImages = [
  { value: '', label: '-- Tanpa Foto --' },
  { value: 'geprek-gondes.jpg', label: 'Ayam Geprek Sambal Gondes' },
  { value: 'geprek-mozarella.jpg', label: 'Ayam Geprek Mozarella' },
  { value: 'sambal-kampoeng.jpg', label: 'Ayam Sambal Kampoeng' },
  { value: 'kalasan.jpg', label: 'Ayam Goreng Kalasan' },
  { value: 'sambal-matah.jpg', label: 'Ayam Sambal Matah' },
  { value: 'nasi-goreng.jpg', label: 'Nasi Goreng Kampoeng' },
  { value: 'indomie.jpg', label: 'Indomie Ayam Geprek' },
  { value: 'es-teh.jpg', label: 'Es Teh Manis Jumbo' },
  { value: 'galeri-1.jpg', label: 'Galeri: Ayam Geprek Rawit' },
  { value: 'galeri-4.jpg', label: 'Galeri: Ayam Goreng Dadakan' },
  { value: 'galeri-6.jpg', label: 'Galeri: Minuman Segar' },
]

function compressImageFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('File gambar gagal dibaca.'))
    reader.onload = () => {
      const img = new Image()
      img.onerror = () => reject(new Error('Format gambar tidak didukung browser.'))
      img.onload = () => {
        const maxSize = 720
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height))
        const width = Math.max(1, Math.round(img.width * scale))
        const height = Math.max(1, Math.round(img.height * scale))
        const canvas = document.createElement('canvas')
        canvas.width = width
        canvas.height = height
        const ctx = canvas.getContext('2d')
        if (!ctx) {
          resolve(reader.result)
          return
        }
        ctx.drawImage(img, 0, 0, width, height)
        resolve(canvas.toDataURL('image/jpeg', 0.82))
      }
      img.src = String(reader.result)
    }
    reader.readAsDataURL(file)
  })
}

const emptyMenuForm = {
  category: menuCategories[0],
  name: '',
  price: '',
  description: '',
  image: '',
  available: true,
}

function Admin() {
  const [authenticated, setAuthenticated] = useState(sessionStorage.getItem(AUTH_STORAGE_KEY) === 'true')
  const [credentials, setCredentials] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [activeTab, setActiveTab] = useState('dashboard')

  const [search, setSearch] = useState('')
  const [orderStatusFilter, setOrderStatusFilter] = useState('')
  const [orderSort, setOrderSort] = useState('newest')
  const [orders, setOrders] = useState(readOrders)

  const [menuItems, setMenuItems] = useMenuCatalog()
  const [menuSearch, setMenuSearch] = useState('')
  const [menuCategoryFilter, setMenuCategoryFilter] = useState('')
  const [menuSort, setMenuSort] = useState('default')
  const [showMenuForm, setShowMenuForm] = useState(false)
  const [editingMenuId, setEditingMenuId] = useState(null)
  const [menuForm, setMenuForm] = useState(emptyMenuForm)
  const [menuError, setMenuError] = useState('')

  useEffect(() => {
    function syncOrders(event) {
      if (event.key === 'pakgondes_orders') {
        setOrders(readOrders())
      }
    }

    window.addEventListener('storage', syncOrders)
    return () => window.removeEventListener('storage', syncOrders)
  }, [])

  function login(event) {
    event.preventDefault()
    if (credentials.email !== ADMIN_EMAIL || credentials.password !== ADMIN_PASSWORD) {
      setError('Email atau kata sandi tidak sesuai.')
      return
    }
    sessionStorage.setItem(AUTH_STORAGE_KEY, 'true')
    setAuthenticated(true)
    setError('')
  }

  function logout() {
    sessionStorage.removeItem(AUTH_STORAGE_KEY)
    setAuthenticated(false)
  }

  function updateStatus(orderId, status) {
    const updatedOrders = orders.map((order) => (
      order.id === orderId ? { ...order, status } : order
    ))
    saveOrders(updatedOrders)
    setOrders(updatedOrders)
  }

  function submitMenu(event) {
    event.preventDefault()
    const price = Number(menuForm.price)
    const name = menuForm.name.trim()
    const description = menuForm.description.trim()

    if (!name || !description) {
      setMenuError('Nama dan deskripsi menu tidak boleh kosong.')
      return
    }
    if (!Number.isSafeInteger(price) || price < 0) {
      setMenuError('Harga harus berupa angka Rupiah bulat dan tidak boleh negatif.')
      return
    }
    if (menuItems.some((item) => (
      item.id !== editingMenuId
      && item.category === menuForm.category
      && item.name.toLocaleLowerCase('id-ID') === name.toLocaleLowerCase('id-ID')
    ))) {
      setMenuError('Nama menu sudah ada di kategori tersebut.')
      return
    }

    const menuDetails = {
      category: menuForm.category,
      name,
      description,
      price,
      available: menuForm.available,
      ...(menuForm.image ? { image: menuForm.image } : {}),
    }

    const updatedMenu = editingMenuId
      ? menuItems.map((item) => {
        if (item.id !== editingMenuId) return item
        const nextItem = { ...item, ...menuDetails }
        if (!menuForm.image) delete nextItem.image
        return nextItem
      })
      : [...menuItems, { ...menuDetails, id: createMenuId(name) }]

    try {
      saveMenu(updatedMenu)
      setMenuItems(updatedMenu)
      setEditingMenuId(null)
      setMenuForm(emptyMenuForm)
      setMenuError('')
      setShowMenuForm(false)
    } catch (saveError) {
      setMenuError(`Menu gagal disimpan di browser ini: ${saveError.message}`)
    }
  }

  function editMenu(item) {
    setActiveTab('menu')
    setShowMenuForm(true)
    setEditingMenuId(item.id)
    setMenuForm({
      category: item.category,
      name: item.name,
      price: String(item.price),
      description: item.description,
      image: item.image || '',
      available: item.available !== false,
    })
    setMenuError('')
    window.setTimeout(() => document.getElementById('menu-category')?.focus(), 50)
  }

  function toggleMenuAvailability(item) {
    const updatedMenu = menuItems.map((menu) => (
      menu.id === item.id ? { ...menu, available: item.available === false } : menu
    ))
    try {
      saveMenu(updatedMenu)
      setMenuItems(updatedMenu)
    } catch (saveError) {
      setMenuError(`Status stok gagal diperbarui: ${saveError.message}`)
    }
  }

  function deleteMenu(item) {
    if (!window.confirm(`Hapus menu "${item.name}"?`)) return
    const updatedMenu = menuItems.filter((menu) => menu.id !== item.id)
    try {
      saveMenu(updatedMenu)
      setMenuItems(updatedMenu)
      if (editingMenuId === item.id) cancelMenuEdit()
    } catch (saveError) {
      setMenuError(`Menu gagal dihapus: ${saveError.message}`)
    }
  }

  function cancelMenuEdit() {
    setEditingMenuId(null)
    setMenuForm(emptyMenuForm)
    setMenuError('')
    setShowMenuForm(false)
  }

  async function handleImageUpload(event) {
    const file = event.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setMenuError('Harap pilih file gambar (JPG, PNG, atau WebP).')
      return
    }
    try {
      const dataUrl = await compressImageFile(file)
      setMenuForm((prev) => ({ ...prev, image: dataUrl }))
      setMenuError('')
    } catch (uploadError) {
      setMenuError(uploadError.message)
    } finally {
      event.target.value = ''
    }
  }

  const normalizedSearch = search.trim().toLocaleLowerCase('id-ID')
  const filteredOrders = orders.filter((order) => {
    const orderDate = new Date(order.createdAt)
    const searchableValues = [
      order.id,
      order.customer,
      order.phone,
      order.service,
      order.notes,
      order.status,
      ...order.items.map((item) => item.name),
      order.createdAt,
      Number.isNaN(orderDate.getTime()) ? '' : orderDate.toLocaleString('id-ID'),
    ].filter(Boolean)
    const matchesSearch = searchableValues.some((value) => (
      value.toLocaleLowerCase('id-ID').includes(normalizedSearch)
    ))
    const matchesStatus = !orderStatusFilter || order.status === orderStatusFilter
    return matchesSearch && matchesStatus
  }).sort((a, b) => {
    if (orderSort === 'oldest') return new Date(a.createdAt) - new Date(b.createdAt)
    if (orderSort === 'total-desc') return b.total - a.total
    if (orderSort === 'total-asc') return a.total - b.total
    return new Date(b.createdAt) - new Date(a.createdAt)
  })

  const normalizedMenuSearch = menuSearch.trim().toLocaleLowerCase('id-ID')
  const filteredMenus = sortMenuItems(
    menuItems.filter((item) => {
      const matchesCategory = !menuCategoryFilter || item.category === menuCategoryFilter
      const matchesQuery = !normalizedMenuSearch
        || item.name.toLocaleLowerCase('id-ID').includes(normalizedMenuSearch)
        || item.description.toLocaleLowerCase('id-ID').includes(normalizedMenuSearch)
      return matchesCategory && matchesQuery
    }),
    menuSort,
  )

  const newOrders = orders.filter((order) => (
    order.status === 'Baru' || order.status === 'Menunggu konfirmasi'
  )).length
  const completedOrders = orders.filter((order) => order.status === 'Selesai')
  const revenue = completedOrders.reduce((total, order) => total + order.total, 0)
  const availableMenuCount = menuItems.filter((item) => item.available !== false).length

  const menuOrderCounts = new Map()
  for (const order of orders) {
    if (order.status === 'Dibatalkan') continue
    for (const item of order.items) {
      menuOrderCounts.set(item.name, (menuOrderCounts.get(item.name) || 0) + item.quantity)
    }
  }
  const topOrderedMenus = [...menuOrderCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)

  if (!authenticated) {
    return (
      <div className="admin-login-page">
        <link rel="stylesheet" href={adminLteStylesheet} />
        <div className="admin-login-card card card-outline card-danger shadow">
          <div className="card-header text-center">
            <a
              href={pageUrl('beranda')}
              onClick={(event) => handleSpaLinkClick(event, 'beranda')}
              className="h2 text-decoration-none"
            >
              <b>Pak</b> Gondesss
            </a>
          </div>
          <div className="card-body">
            <p className="login-box-msg">Masuk untuk membuka Panel Admin</p>
            <form onSubmit={login}>
              <div className="input-group mb-3">
                <input
                  className="form-control"
                  type="email"
                  aria-label="Email admin"
                  autoComplete="username"
                  placeholder="Email admin"
                  value={credentials.email}
                  onChange={(event) => setCredentials({ ...credentials, email: event.target.value })}
                  required
                />
                <span className="input-group-text"><i className="bi bi-envelope" aria-hidden="true" /></span>
              </div>
              <div className="input-group mb-3">
                <input
                  className="form-control"
                  type="password"
                  aria-label="Kata sandi"
                  autoComplete="current-password"
                  placeholder="Kata sandi"
                  value={credentials.password}
                  onChange={(event) => setCredentials({ ...credentials, password: event.target.value })}
                  required
                />
                <span className="input-group-text"><i className="bi bi-lock" aria-hidden="true" /></span>
              </div>
              {error && <p className="alert alert-danger py-2" role="alert">{error}</p>}
              <button className="btn btn-danger w-100" type="submit">Masuk ke Dashboard</button>
            </form>
            <div className="d-flex justify-content-between align-items-center mt-3 pt-2 border-top small">
              <span className="text-secondary">Mode demo lokal</span>
              <a
                href={pageUrl('beranda')}
                onClick={(event) => handleSpaLinkClick(event, 'beranda')}
                className="text-danger text-decoration-none"
              >
                &larr; Kembali ke Website
              </a>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const tabTitles = {
    dashboard: 'Ringkasan Dashboard',
    orders: 'Data Pesanan',
    menu: 'Kelola Menu',
  }

  return (
    <div className="app-wrapper layout-fixed sidebar-expand-lg bg-body-tertiary adminlte-dashboard">
      <link rel="stylesheet" href={adminLteStylesheet} />
      <nav className="app-header navbar navbar-expand bg-body">
        <div className="container-fluid">
          <button
            className="btn btn-link nav-link"
            type="button"
            data-lte-toggle="sidebar"
            aria-label="Buka atau tutup navigasi admin"
          >
            <i className="bi bi-list fs-4" aria-hidden="true" />
          </button>
          <span className="navbar-text fw-semibold text-truncate">
            <span className="d-none d-sm-inline">Admin Panel </span>Ayam Pak Gondesss
          </span>
          <div className="ms-auto d-flex align-items-center gap-2 flex-shrink-0">
            {newOrders > 0 && (
              <button
                type="button"
                className="btn btn-sm btn-warning fw-semibold"
                onClick={() => setActiveTab('orders')}
                aria-label={`${newOrders} pesanan perlu diproses`}
              >
                <i className="bi bi-bell-fill me-1" aria-hidden="true" />
                <span>{newOrders}</span>
                <span className="d-none d-md-inline"> Perlu Diproses</span>
              </button>
            )}
            <button className="btn btn-outline-danger btn-sm" type="button" onClick={logout}>
              <i className="bi bi-box-arrow-right me-sm-1" aria-hidden="true" />
              <span className="d-none d-sm-inline">Keluar</span>
            </button>
          </div>
        </div>
      </nav>

      <aside className="app-sidebar bg-dark shadow" data-bs-theme="dark">
        <div className="sidebar-brand">
          <button
            type="button"
            className="brand-link border-0 bg-transparent text-start w-100"
            onClick={() => setActiveTab('dashboard')}
          >
            <span className="brand-text fw-light"><b>Pak</b> Gondesss</span>
          </button>
        </div>
        <div className="sidebar-wrapper">
          <nav className="mt-2" aria-label="Navigasi dashboard">
            <ul className="nav sidebar-menu flex-column" role="menu">
              <li className="nav-item">
                <button
                  type="button"
                  className={`nav-link w-100 text-start border-0 bg-transparent ${activeTab === 'dashboard' ? 'active' : ''}`}
                  onClick={() => setActiveTab('dashboard')}
                >
                  <i className="nav-icon bi bi-speedometer2" aria-hidden="true" />
                  <p>Dashboard</p>
                </button>
              </li>
              <li className="nav-item">
                <button
                  type="button"
                  className={`nav-link w-100 text-start border-0 bg-transparent d-flex align-items-center ${activeTab === 'orders' ? 'active' : ''}`}
                  onClick={() => setActiveTab('orders')}
                >
                  <i className="nav-icon bi bi-receipt" aria-hidden="true" />
                  <p className="flex-grow-1">Data Pesanan</p>
                  {newOrders > 0 && <span className="badge text-bg-warning ms-auto">{newOrders}</span>}
                </button>
              </li>
              <li className="nav-item">
                <button
                  type="button"
                  className={`nav-link w-100 text-start border-0 bg-transparent ${activeTab === 'menu' ? 'active' : ''}`}
                  onClick={() => setActiveTab('menu')}
                >
                  <i className="nav-icon bi bi-egg-fried" aria-hidden="true" />
                  <p>Kelola Menu ({menuItems.length})</p>
                </button>
              </li>
              <li className="nav-item mt-3 border-top border-secondary border-opacity-25 pt-2">
                <a
                  className="nav-link"
                  href={pageUrl('beranda')}
                  onClick={(event) => handleSpaLinkClick(event, 'beranda')}
                >
                  <i className="nav-icon bi bi-arrow-left" aria-hidden="true" />
                  <p>Kembali ke Website</p>
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </aside>

      <main className="app-main" id="dashboard">
        <div className="app-content-header">
          <div className="container-fluid">
            <div className="row align-items-center">
              <div className="col-sm-6"><h1 className="mb-0 h3">{tabTitles[activeTab]}</h1></div>
              <div className="col-sm-6">
                <ol className="breadcrumb float-sm-end mb-0">
                  <li className="breadcrumb-item">
                    <a href={pageUrl('beranda')} onClick={(event) => handleSpaLinkClick(event, 'beranda')}>
                      Website
                    </a>
                  </li>
                  <li className="breadcrumb-item active">{tabTitles[activeTab]}</li>
                </ol>
              </div>
            </div>
          </div>
        </div>

        <div className="app-content">
          <div className="container-fluid">
            <div className="d-flex d-lg-none gap-2 overflow-auto pb-2 mb-3 category-tabs-scroll" role="tablist" aria-label="Tab admin mobile">
              <button
                type="button"
                className={`btn btn-sm rounded-pill text-nowrap ${activeTab === 'dashboard' ? 'btn-danger' : 'btn-outline-secondary'}`}
                onClick={() => setActiveTab('dashboard')}
              >
                Dashboard
              </button>
              <button
                type="button"
                className={`btn btn-sm rounded-pill text-nowrap ${activeTab === 'orders' ? 'btn-danger' : 'btn-outline-secondary'}`}
                onClick={() => setActiveTab('orders')}
              >
                Pesanan {newOrders > 0 ? `(${newOrders})` : ''}
              </button>
              <button
                type="button"
                className={`btn btn-sm rounded-pill text-nowrap ${activeTab === 'menu' ? 'btn-danger' : 'btn-outline-secondary'}`}
                onClick={() => setActiveTab('menu')}
              >
                Kelola Menu ({menuItems.length})
              </button>
            </div>
            <div className="row g-3 mb-4">
              <div className="col-12 col-sm-6 col-lg-3">
                <div className="small-box text-bg-primary">
                  <div className="inner"><h3>{orders.length}</h3><p>Total Pesanan</p></div>
                  <i className="small-box-icon bi bi-receipt" aria-hidden="true" />
                </div>
              </div>
              <div className="col-12 col-sm-6 col-lg-3">
                <div className="small-box text-bg-warning">
                  <div className="inner"><h3>{newOrders}</h3><p>Perlu Diproses</p></div>
                  <i className="small-box-icon bi bi-hourglass-split" aria-hidden="true" />
                </div>
              </div>
              <div className="col-12 col-sm-6 col-lg-3">
                <div className="small-box text-bg-success">
                  <div className="inner"><h3>{availableMenuCount}/{menuItems.length}</h3><p>Menu Tersedia</p></div>
                  <i className="small-box-icon bi bi-egg-fried" aria-hidden="true" />
                </div>
              </div>
              <div className="col-12 col-sm-6 col-lg-3">
                <div className="small-box text-bg-danger">
                  <div className="inner"><h3 className="fs-4">{formatRupiah(revenue)}</h3><p>Omzet Selesai</p></div>
                  <i className="small-box-icon bi bi-cash-stack" aria-hidden="true" />
                </div>
              </div>
            </div>

            {activeTab === 'dashboard' && (
              <div className="row g-4">
                <div className="col-lg-7">
                  <div className="card h-100">
                    <div className="card-header d-flex justify-content-between align-items-center">
                      <h2 className="card-title mb-0">Pesanan Terbaru</h2>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-danger ms-auto"
                        onClick={() => setActiveTab('orders')}
                      >
                        Lihat Semua &rarr;
                      </button>
                    </div>
                    <div className="card-body p-0">
                      <div className="table-responsive">
                        <table className="table table-hover align-middle mb-0">
                          <thead><tr><th>No. Pesanan</th><th>Pelanggan</th><th>Total</th><th>Status</th></tr></thead>
                          <tbody>
                            {orders.slice(0, 5).map((order) => (
                              <tr key={order.id}>
                                <td><strong>{order.id}</strong><br /><small className="text-secondary">{order.service}</small></td>
                                <td>{order.customer}<br /><small className="text-secondary">{order.phone}</small></td>
                                <td className="text-nowrap">{formatRupiah(order.total)}</td>
                                <td>
                                  <span className={`badge ${statusBadgeClass[order.status] || 'text-bg-secondary'}`}>
                                    {order.status}
                                  </span>
                                </td>
                              </tr>
                            ))}
                            {orders.length === 0 && (
                              <tr><td colSpan="4" className="text-center text-secondary py-4">Belum ada pesanan masuk di browser ini.</td></tr>
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-lg-5">
                  <div className="card h-100">
                    <div className="card-header">
                      <h2 className="card-title mb-0">Menu Paling Sering Dipesan</h2>
                    </div>
                    <div className="card-body">
                      {topOrderedMenus.length === 0 ? (
                        <p className="text-secondary mb-0">Statistik akan muncul setelah ada pesanan masuk.</p>
                      ) : (
                        <ul className="list-group list-group-flush">
                          {topOrderedMenus.map(([name, qty]) => (
                            <li className="list-group-item px-0 d-flex justify-content-between align-items-center" key={name}>
                              <span>{name}</span>
                              <span className="badge text-bg-danger rounded-pill">{qty} porsi</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                    <div className="card-footer small text-secondary">
                      <i className="bi bi-info-circle me-1" aria-hidden="true" />
                      Data tersimpan lokal di <code>localStorage</code> browser ini.
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'orders' && (
              <div className="card" id="orders">
                <div className="card-header d-flex flex-wrap gap-2 align-items-center">
                  <h2 className="card-title mb-0 me-auto">Daftar Pesanan ({filteredOrders.length})</h2>
                  <div className="card-tools d-flex flex-wrap gap-2">
                    <div className="input-group input-group-sm admin-search">
                      <label className="visually-hidden" htmlFor="admin-search">Cari pesanan, pelanggan, atau tanggal</label>
                      <input
                        className="form-control"
                        id="admin-search"
                        type="search"
                        placeholder="Cari pesanan / nama / catatan..."
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                      />
                      <span className="input-group-text"><i className="bi bi-search" aria-hidden="true" /></span>
                    </div>
                    <label className="visually-hidden" htmlFor="order-status-filter">Filter status pesanan</label>
                    <select
                      className="form-select form-select-sm admin-status-filter"
                      id="order-status-filter"
                      value={orderStatusFilter}
                      onChange={(event) => setOrderStatusFilter(event.target.value)}
                    >
                      <option value="">Semua status</option>
                      {orderStatuses.map((status) => <option key={status} value={status}>{status}</option>)}
                    </select>
                    <label className="visually-hidden" htmlFor="admin-order-sort">Urutkan pesanan</label>
                    <select
                      className="form-select form-select-sm admin-status-filter"
                      id="admin-order-sort"
                      value={orderSort}
                      onChange={(event) => setOrderSort(event.target.value)}
                    >
                      <option value="newest">Urutkan: Terbaru</option>
                      <option value="oldest">Urutkan: Terlama</option>
                      <option value="total-desc">Total: Tertinggi</option>
                      <option value="total-asc">Total: Terendah</option>
                    </select>
                  </div>
                </div>
                <div className="card-body p-0">
                  <div className="table-responsive">
                    <table className="table table-striped table-hover align-middle mb-0">
                      <thead>
                        <tr>
                          <th>No. Pesanan</th>
                          <th>Pelanggan</th>
                          <th>Layanan &amp; Menu</th>
                          <th>Catatan</th>
                          <th>Total</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredOrders.map((order) => (
                          <tr key={order.id}>
                            <td>
                              <strong>{order.id}</strong>
                              <br />
                              <small className="text-secondary">{new Date(order.createdAt).toLocaleString('id-ID')}</small>
                            </td>
                            <td>
                              {order.customer}
                              <br />
                              <span className="text-secondary small">{order.phone}</span>
                            </td>
                            <td>
                              <span className="badge text-bg-light border mb-1">{order.service}</span>
                              {order.items.map((item) => (
                                <div className="small" key={item.id}>{item.name} &times; {item.quantity}</div>
                              ))}
                            </td>
                            <td className="small text-secondary" style={{ maxWidth: '220px' }}>
                              {order.notes || <span className="fst-italic">-</span>}
                            </td>
                            <td className="text-nowrap fw-bold">{formatRupiah(order.total)}</td>
                            <td>
                              <label className="visually-hidden" htmlFor={`status-${order.id}`}>Status {order.id}</label>
                              <select
                                className="form-select form-select-sm"
                                id={`status-${order.id}`}
                                value={order.status}
                                onChange={(event) => updateStatus(order.id, event.target.value)}
                              >
                                {orderStatuses.map((status) => <option key={status}>{status}</option>)}
                              </select>
                            </td>
                          </tr>
                        ))}
                        {filteredOrders.length === 0 && (
                          <tr><td className="text-center text-secondary py-4" colSpan="6">Tidak ada pesanan yang cocok.</td></tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'menu' && (
              <section id="menu-management">
                {(showMenuForm || editingMenuId) && (
                  <div className="card card-outline card-danger mb-4">
                    <div className="card-header d-flex justify-content-between align-items-center">
                      <h2 className="card-title mb-0">
                        {editingMenuId ? 'Edit Menu' : 'Tambah Menu Baru'}
                      </h2>
                      <button type="button" className="btn-close ms-auto" aria-label="Tutup form menu" onClick={cancelMenuEdit} />
                    </div>
                    <div className="card-body">
                      <form className="row g-3" onSubmit={submitMenu}>
                        <div className="col-md-4">
                          <label className="form-label" htmlFor="menu-category">Kategori</label>
                          <select
                            className="form-select"
                            id="menu-category"
                            value={menuForm.category}
                            onChange={(event) => setMenuForm({ ...menuForm, category: event.target.value })}
                          >
                            {menuCategories.map((category) => <option key={category}>{category}</option>)}
                          </select>
                        </div>
                        <div className="col-md-5">
                          <label className="form-label" htmlFor="menu-name">Nama Menu</label>
                          <input
                            className="form-control"
                            id="menu-name"
                            value={menuForm.name}
                            onChange={(event) => setMenuForm({ ...menuForm, name: event.target.value })}
                            maxLength="100"
                            required
                          />
                        </div>
                        <div className="col-md-3">
                          <label className="form-label" htmlFor="menu-price">Harga (Rupiah)</label>
                          <input
                            className="form-control"
                            id="menu-price"
                            type="number"
                            min="0"
                            step="1"
                            value={menuForm.price}
                            onChange={(event) => setMenuForm({ ...menuForm, price: event.target.value })}
                            required
                          />
                        </div>
                        <div className="col-md-7">
                          <label className="form-label" htmlFor="menu-description">Deskripsi</label>
                          <textarea
                            className="form-control"
                            id="menu-description"
                            rows="3"
                            value={menuForm.description}
                            onChange={(event) => setMenuForm({ ...menuForm, description: event.target.value })}
                            maxLength="300"
                            required
                          />
                          <label className="form-check mt-2">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              checked={menuForm.available}
                              onChange={(event) => setMenuForm({ ...menuForm, available: event.target.checked })}
                            />
                            <span className="form-check-label">Stok Tersedia</span>
                          </label>
                        </div>
                        <div className="col-md-5">
                          <label className="form-label" htmlFor="menu-image-upload">Gambar Menu (Opsional)</label>
                          <div className="d-flex align-items-start gap-3">
                            {menuForm.image && imageUrl(menuForm.image) ? (
                              <img
                                src={imageUrl(menuForm.image)}
                                alt="Preview menu"
                                className="rounded border flex-shrink-0"
                                style={{ width: '76px', height: '76px', objectFit: 'cover' }}
                              />
                            ) : (
                              <div
                                className="rounded border bg-light text-secondary d-flex align-items-center justify-content-center flex-shrink-0"
                                style={{ width: '76px', height: '76px' }}
                                aria-hidden="true"
                              >
                                <i className="bi bi-image fs-4" />
                              </div>
                            )}
                            <div className="flex-grow-1 d-grid gap-2">
                              <input
                                className="form-control form-control-sm"
                                id="menu-image-upload"
                                type="file"
                                accept="image/*"
                                onChange={handleImageUpload}
                              />
                              <select
                                className="form-select form-select-sm"
                                id="menu-image"
                                aria-label="Pilih foto bawaan"
                                value={availableImages.some((img) => img.value === menuForm.image) ? menuForm.image : ''}
                                onChange={(event) => setMenuForm({ ...menuForm, image: event.target.value })}
                              >
                                <option value="">
                                  {menuForm.image && !availableImages.some((img) => img.value === menuForm.image)
                                    ? 'Foto unggahan / URL kustom aktif'
                                    : '-- Atau pilih foto bawaan --'}
                                </option>
                                {availableImages.filter((img) => img.value).map((img) => (
                                  <option key={img.value} value={img.value}>{img.label}</option>
                                ))}
                              </select>
                              <div className="d-flex gap-2">
                                <input
                                  className="form-control form-control-sm"
                                  type="url"
                                  aria-label="Atau tempel URL gambar"
                                  placeholder="Atau tempel URL gambar (https://...)"
                                  value={
                                    menuForm.image
                                    && !availableImages.some((img) => img.value === menuForm.image)
                                    && !menuForm.image.startsWith('data:')
                                      ? menuForm.image
                                      : ''
                                  }
                                  onChange={(event) => setMenuForm({ ...menuForm, image: event.target.value.trim() })}
                                />
                                {menuForm.image && (
                                  <button
                                    type="button"
                                    className="btn btn-sm btn-outline-secondary text-nowrap"
                                    onClick={() => setMenuForm({ ...menuForm, image: '' })}
                                  >
                                    Hapus
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                        {menuError && <div className="col-12"><p className="alert alert-danger mb-0" role="alert">{menuError}</p></div>}
                        <div className="col-12 d-flex gap-2">
                          <button className="btn btn-danger" type="submit">
                            <i className={`bi ${editingMenuId ? 'bi-save' : 'bi-plus-lg'} me-1`} aria-hidden="true" />
                            {editingMenuId ? 'Simpan Perubahan' : 'Simpan Menu'}
                          </button>
                          <button className="btn btn-outline-secondary" type="button" onClick={cancelMenuEdit}>
                            Batal
                          </button>
                        </div>
                      </form>
                    </div>
                  </div>
                )}

                <div className="card">
                  <div className="card-header d-flex flex-wrap gap-2 align-items-center">
                    <h2 className="card-title mb-0 me-auto">Daftar Menu ({filteredMenus.length})</h2>
                    <div className="input-group input-group-sm admin-search">
                      <label className="visually-hidden" htmlFor="admin-menu-search">Cari menu</label>
                      <input
                        id="admin-menu-search"
                        type="search"
                        className="form-control"
                        placeholder="Cari nama menu..."
                        value={menuSearch}
                        onChange={(event) => setMenuSearch(event.target.value)}
                      />
                    </div>
                    <label className="visually-hidden" htmlFor="admin-menu-category">Filter kategori</label>
                    <select
                      id="admin-menu-category"
                      className="form-select form-select-sm admin-status-filter"
                      value={menuCategoryFilter}
                      onChange={(event) => setMenuCategoryFilter(event.target.value)}
                    >
                      <option value="">Semua kategori</option>
                      {menuCategories.map((category) => <option key={category} value={category}>{category}</option>)}
                    </select>
                    <label className="visually-hidden" htmlFor="admin-menu-sort">Urutkan menu</label>
                    <select
                      id="admin-menu-sort"
                      className="form-select form-select-sm admin-status-filter"
                      value={menuSort}
                      onChange={(event) => setMenuSort(event.target.value)}
                    >
                      <option value="default">Urutkan: Bawaan</option>
                      <option value="price-asc">Harga: Termurah</option>
                      <option value="price-desc">Harga: Termahal</option>
                      <option value="name-asc">Nama: A &ndash; Z</option>
                      <option value="name-desc">Nama: Z &ndash; A</option>
                    </select>
                    {!showMenuForm && !editingMenuId && (
                      <button
                        type="button"
                        className="btn btn-sm btn-danger"
                        onClick={() => {
                          setEditingMenuId(null)
                          setMenuForm(emptyMenuForm)
                          setShowMenuForm(true)
                        }}
                      >
                        <i className="bi bi-plus-lg me-1" aria-hidden="true" />Tambah Menu
                      </button>
                    )}
                  </div>
                  <div className="card-body p-0">
                    <div className="table-responsive">
                      <table className="table table-striped table-hover align-middle mb-0">
                        <thead>
                          <tr>
                            <th>Kategori</th>
                            <th>Nama Menu</th>
                            <th>Harga</th>
                            <th>Stok</th>
                            <th>Aksi</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredMenus.map((item) => {
                            const available = item.available !== false
                            return (
                              <tr key={item.id}>
                                <td><span className="badge text-bg-light border">{item.category}</span></td>
                                <td>
                                  <div className="d-flex align-items-center gap-2">
                                    {item.image && imageUrl(item.image) ? (
                                      <img
                                        src={imageUrl(item.image)}
                                        alt={item.name}
                                        className="rounded border flex-shrink-0"
                                        style={{ width: '42px', height: '42px', objectFit: 'cover' }}
                                      />
                                    ) : (
                                      <span
                                        className="rounded border bg-light text-secondary d-inline-flex align-items-center justify-content-center flex-shrink-0"
                                        style={{ width: '42px', height: '42px' }}
                                        aria-hidden="true"
                                      >
                                        <i className="bi bi-image" />
                                      </span>
                                    )}
                                    <div>
                                      <strong>{item.name}</strong>
                                      <small className="d-block text-secondary">{item.description}</small>
                                    </div>
                                  </div>
                                </td>
                                <td className="text-nowrap fw-semibold">{formatRupiah(item.price)}</td>
                                <td>
                                  <button
                                    type="button"
                                    className={`btn btn-sm ${available ? 'btn-outline-success' : 'btn-outline-secondary'}`}
                                    onClick={() => toggleMenuAvailability(item)}
                                    title="Klik untuk ubah ketersediaan stok"
                                  >
                                    {available ? 'Tersedia' : 'Habis'}
                                  </button>
                                </td>
                                <td className="text-nowrap">
                                  <button className="btn btn-sm btn-outline-danger" type="button" onClick={() => editMenu(item)}>
                                    <i className="bi bi-pencil me-1" aria-hidden="true" />Edit
                                  </button>
                                  <button className="btn btn-sm btn-outline-secondary ms-1" type="button" onClick={() => deleteMenu(item)}>
                                    <i className="bi bi-trash me-1" aria-hidden="true" />Hapus
                                  </button>
                                </td>
                              </tr>
                            )
                          })}
                          {filteredMenus.length === 0 && (
                            <tr><td className="text-center text-secondary py-4" colSpan="5">Tidak ada menu yang cocok.</td></tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                  <div className="card-footer text-secondary small">
                    Perubahan menu dan status stok langsung tersinkron ke halaman publik.
                  </div>
                </div>
              </section>
            )}
          </div>
        </div>
      </main>

      <footer className="app-footer">
        <strong>Ayam Pak Gondesss</strong> &mdash; Dashboard Admin
      </footer>
    </div>
  )
}

export default Admin
