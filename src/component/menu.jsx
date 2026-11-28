// Halaman menu menampilkan katalog interaktif dengan filter kategori, pencarian, stepper keranjang, tampilan daftar, dan modal foto.
import { useState } from 'react'
import { imageUrl } from './media.js'
import { useCart } from './cart-hook.js'
import { formatRupiah } from './cart-utils.js'
import { menuCategories, menuCategoryLabels, sortMenuItems } from './menu-data.js'
import { handleSpaLinkClick, pageUrl } from './navigation.js'
import useMenuCatalog from './use-menu-catalog.js'

const anchorToCategory = {
  'paket-spesial': 'Paket Spesial',
  'paket-nasi': 'Paket Nasi',
  'paket-indomie': 'Paket Indomie',
  'ala-carte': 'Ala Carte & Cemilan',
  minuman: 'Aneka Minuman',
}

const categoryIcons = {
  'Paket Spesial': 'bi-stars',
  'Paket Nasi': 'bi-egg-fried',
  'Paket Indomie': 'bi-fire',
  'Ala Carte & Cemilan': 'bi-basket2',
  'Aneka Minuman': 'bi-cup-straw',
}

function Menu({ activeAnchor = '' }) {
  const { items, addItem, updateQuantity, itemCount, total } = useCart()
  const [menuItems] = useMenuCatalog()
  const [selectedCategory, setSelectedCategory] = useState(
    anchorToCategory[activeAnchor] || 'Semua',
  )
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('default')
  const [viewMode, setViewMode] = useState('grid')
  const [previewItem, setPreviewItem] = useState(null)

  const quantityMap = Object.fromEntries(items.map((item) => [item.id, item.quantity]))
  const normalizedSearch = searchQuery.trim().toLocaleLowerCase('id-ID')

  const availableCategories = menuCategories.filter((cat) => (
    menuItems.some((item) => item.category === cat)
  ))

  const filteredItems = sortMenuItems(
    menuItems.filter((item) => {
      const matchesCategory = selectedCategory === 'Semua' || item.category === selectedCategory
      const matchesSearch = !normalizedSearch
        || item.name.toLocaleLowerCase('id-ID').includes(normalizedSearch)
        || item.description.toLocaleLowerCase('id-ID').includes(normalizedSearch)
      return matchesCategory && matchesSearch
    }),
    sortBy,
  )
  const itemsWithPhotos = filteredItems.filter((item) => item.image && imageUrl(item.image))
  const itemsWithoutPhotos = filteredItems.filter((item) => !item.image || !imageUrl(item.image))

  function renderOrderAction(item) {
    if (item.available === false) {
      return (
        <button className="btn btn-sm btn-outline-secondary" type="button" disabled>
          Stok Habis
        </button>
      )
    }
    const qty = quantityMap[item.id] || 0
    if (qty > 0) {
      return (
        <div className="qty-stepper" aria-label={`Jumlah ${item.name}`}>
          <button
            type="button"
            aria-label={`Kurangi ${item.name}`}
            onClick={() => updateQuantity(item.id, qty - 1)}
          >
            &minus;
          </button>
          <span>{qty}</span>
          <button
            type="button"
            aria-label={`Tambah ${item.name}`}
            onClick={() => updateQuantity(item.id, qty + 1)}
          >
            +
          </button>
        </div>
      )
    }
    return (
      <button
        className="btn btn-sm btn-danger rounded-pill px-3"
        type="button"
        onClick={() => addItem({ id: item.id, name: item.name, price: item.price })}
        aria-label={`Tambah ${item.name} ke keranjang`}
      >
        <i className="bi bi-plus-lg me-1" aria-hidden="true" />
        Tambah
      </button>
    )
  }

  return (
    <>
      <section className="hero-editorial py-4 py-md-5 border-bottom">
        <div className="container">
          <p className="section-kicker mb-2">
            Resep Khas Grogol &amp; Semarang &bull; 100% Halal
          </p>
          <div className="d-flex flex-column flex-lg-row justify-content-between align-items-lg-end gap-3">
            <div>
              <h1 className="mb-2">Daftar Menu Ayam Pak Gondesss</h1>
              <p className="text-secondary mb-0">
                Pilih langsung menu favoritmu, atur porsi, dan gratis pilih level pedas 1 &ndash; 5 saat checkout.
              </p>
            </div>
            <div className="d-flex gap-2 flex-wrap">
              <a
                className="btn btn-danger rounded-pill px-4"
                href={pageUrl('cart')}
                onClick={(event) => handleSpaLinkClick(event, 'cart')}
              >
                <i className="bi bi-bag me-2" aria-hidden="true" />
                Keranjang ({itemCount})
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="category-pills-wrap py-3">
        <div className="container">
          <div className="d-flex flex-column flex-lg-row justify-content-between gap-2 gap-lg-3 align-items-stretch align-items-lg-center">
            <div className="d-flex gap-2 overflow-auto pb-1 category-tabs-scroll" role="tablist" aria-label="Filter kategori menu">
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategory === 'Semua'}
                className={`btn btn-sm category-pill ${selectedCategory === 'Semua' ? 'btn-danger' : 'btn-outline-secondary'}`}
                onClick={() => setSelectedCategory('Semua')}
              >
                Semua ({menuItems.length})
              </button>
              {availableCategories.map((category) => {
                const count = menuItems.filter((item) => item.category === category).length
                const active = selectedCategory === category
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`btn btn-sm category-pill ${active ? 'btn-danger' : 'btn-outline-secondary'}`}
                    onClick={() => setSelectedCategory(category)}
                  >
                    {menuCategoryLabels[category] || category} ({count})
                  </button>
                )
              })}
            </div>

            <div className="d-flex gap-2 align-items-center w-100 w-lg-auto flex-wrap flex-sm-nowrap">
              <div className="input-group input-group-sm flex-grow-1">
                <span className="input-group-text bg-white">
                  <i className="bi bi-search text-secondary" aria-hidden="true" />
                </span>
                <label className="visually-hidden" htmlFor="menu-search">Cari menu</label>
                <input
                  id="menu-search"
                  type="search"
                  className="form-control"
                  placeholder="Cari ayam, indomie, es teh..."
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                />
              </div>
              <label className="visually-hidden" htmlFor="menu-sort">Urutkan menu</label>
              <select
                id="menu-sort"
                className="form-select form-select-sm w-auto flex-grow-1 flex-sm-grow-0"
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
              >
                <option value="default">Urutkan: Bawaan</option>
                <option value="price-asc">Harga: Termurah</option>
                <option value="price-desc">Harga: Termahal</option>
                <option value="name-asc">Nama: A &ndash; Z</option>
                <option value="name-desc">Nama: Z &ndash; A</option>
              </select>
              <div className="btn-group btn-group-sm" role="group" aria-label="Mode tampilan menu">
                <button
                  type="button"
                  className={`btn ${viewMode === 'grid' ? 'btn-danger' : 'btn-outline-secondary'}`}
                  onClick={() => setViewMode('grid')}
                  title="Tampilan Kartu"
                  aria-label="Tampilan Kartu"
                >
                  <i className="bi bi-grid-fill" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className={`btn ${viewMode === 'list' ? 'btn-danger' : 'btn-outline-secondary'}`}
                  onClick={() => setViewMode('list')}
                  title="Tampilan Daftar Harga"
                  aria-label="Tampilan Daftar Harga"
                >
                  <i className="bi bi-list-ul" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="py-4 py-md-5">
        <div className="container">
          {filteredItems.length === 0 ? (
            <div className="card p-5 text-center">
              <i className="bi bi-search fs-1 text-danger mb-2" aria-hidden="true" />
              <h2 className="h4">Menu tidak ditemukan</h2>
              <p className="text-secondary mb-3">
                Coba kata kunci lain atau tampilkan semua kategori menu.
              </p>
              <button
                type="button"
                className="btn btn-outline-danger align-self-center"
                onClick={() => {
                  setSearchQuery('')
                  setSelectedCategory('Semua')
                  setSortBy('default')
                }}
              >
                Reset Filter
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            <>
              {itemsWithPhotos.length > 0 && (
                <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 row-cols-xl-4 g-4">
                  {itemsWithPhotos.map((item) => {
                    const src = imageUrl(item.image)
                    return (
                      <div className="col" key={item.id}>
                        <article className="card card-elevated p-3 h-100 d-flex flex-column">
                          <div className="position-relative mb-3 photo-zoom-trigger">
                            <button
                              type="button"
                              className="btn p-0 border-0 w-100 d-block text-start"
                              onClick={() => setPreviewItem(item)}
                              aria-label={`Perbesar foto ${item.name}`}
                            >
                              <img
                                className="photo img-fluid w-100 object-fit-cover rounded-3"
                                src={src}
                                alt={item.name}
                                loading="lazy"
                              />
                              <span className="photo-zoom-icon" aria-hidden="true">
                                <i className="bi bi-arrows-angle-expand" />
                              </span>
                            </button>
                          </div>

                          <div className="mb-2 d-flex align-items-center justify-content-between gap-2">
                            <span className="badge rounded-pill badge-eyebrow fw-semibold">
                              {menuCategoryLabels[item.category] || item.category}
                            </span>
                            {item.available === false && (
                              <span className="badge bg-secondary">Habis</span>
                            )}
                          </div>

                          <h2 className="h5 mb-2">{item.name}</h2>
                          <p className="text-secondary small mb-3 flex-grow-1">{item.description}</p>

                          <div className="d-flex align-items-center justify-content-between gap-2 pt-2 border-top mt-auto">
                            <span className="text-danger fw-bold fs-5">{formatRupiah(item.price)}</span>
                            {renderOrderAction(item)}
                          </div>
                        </article>
                      </div>
                    )
                  })}
                </div>
              )}

              {itemsWithoutPhotos.length > 0 && (
                <div className={itemsWithPhotos.length > 0 ? 'mt-5 pt-4 border-top' : ''}>
                  <div className="mb-3">
                    <h2 className="h4 mb-1">Menu Tambahan, Cemilan &amp; Minuman</h2>
                    <p className="text-secondary small mb-0">
                      Pilihan Indomie, lauk ala carte, cemilan renyah, dan minuman segar siap dipesan langsung.
                    </p>
                  </div>
                  <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3">
                    {itemsWithoutPhotos.map((item) => (
                      <div className="col" key={item.id}>
                        <article className="card card-elevated p-3 h-100 d-flex flex-column">
                          <div className="d-flex align-items-center justify-content-between gap-2 mb-2">
                            <span className="badge rounded-pill badge-eyebrow fw-semibold">
                              <i className={`bi ${categoryIcons[item.category] || 'bi-egg-fried'} me-1`} aria-hidden="true" />
                              {menuCategoryLabels[item.category] || item.category}
                            </span>
                            {item.available === false && (
                              <span className="badge bg-secondary">Habis</span>
                            )}
                          </div>
                          <h3 className="h6 mb-1">{item.name}</h3>
                          <p className="text-secondary small mb-3 flex-grow-1">{item.description}</p>
                          <div className="d-flex align-items-center justify-content-between gap-2 pt-2 border-top mt-auto">
                            <span className="text-danger fw-bold">{formatRupiah(item.price)}</span>
                            {renderOrderAction(item)}
                          </div>
                        </article>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="table-responsive border rounded-4 bg-white shadow-sm">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th>Menu</th>
                    <th className="d-none d-sm-table-cell">Kategori</th>
                    <th className="d-none d-md-table-cell">Keterangan</th>
                    <th className="text-end">Harga</th>
                    <th className="text-end">Pesan</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredItems.map((item) => (
                    <tr key={item.id}>
                      <td>
                        <strong>{item.name}</strong>
                        <div className="d-sm-none mt-1">
                          <span className="badge bg-danger-subtle text-danger-emphasis">
                            {menuCategoryLabels[item.category] || item.category}
                          </span>
                        </div>
                        <small className="d-block d-md-none text-secondary mt-1">{item.description}</small>
                      </td>
                      <td className="d-none d-sm-table-cell">
                        <span className="badge bg-danger-subtle text-danger-emphasis">
                          {menuCategoryLabels[item.category] || item.category}
                        </span>
                      </td>
                      <td className="d-none d-md-table-cell text-secondary small">{item.description}</td>
                      <td className="text-end text-nowrap text-danger fw-bold">{formatRupiah(item.price)}</td>
                      <td className="text-end text-nowrap">{renderOrderAction(item)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {itemCount > 0 && (
            <div className="floating-cart-bar mt-4">
              <div className="floating-cart-inner p-3 d-flex flex-column flex-sm-row align-items-stretch align-items-sm-center justify-content-between gap-2 gap-sm-3">
                <div className="d-flex align-items-center justify-content-between justify-content-sm-start gap-3">
                  <span className="badge bg-danger fs-6 px-3 py-2">{itemCount} item</span>
                  <div>
                    <small className="d-block text-light text-opacity-75">Total sementara</small>
                    <strong className="fs-5">{formatRupiah(total)}</strong>
                  </div>
                </div>
                <a
                  className="btn btn-danger rounded-pill fw-semibold px-4 w-100 w-sm-auto text-center"
                  href={pageUrl('cart')}
                  onClick={(event) => handleSpaLinkClick(event, 'cart')}
                >
                  Lanjut ke Keranjang &amp; Checkout &rarr;
                </a>
              </div>
            </div>
          )}
        </div>
      </section>

      {previewItem && (
        <div
          className="modal d-block bg-dark bg-opacity-75 p-2 p-sm-3"
          tabIndex="-1"
          role="dialog"
          aria-modal="true"
          aria-labelledby="preview-modal-title"
          onClick={() => setPreviewItem(null)}
        >
          <div className="modal-dialog modal-dialog-centered modal-lg" onClick={(event) => event.stopPropagation()}>
            <div className="modal-content overflow-hidden rounded-4 border-0">
              <div className="modal-header">
                <div>
                  <h2 className="h5 modal-title mb-0" id="preview-modal-title">{previewItem.name}</h2>
                  <small className="text-danger fw-bold">{formatRupiah(previewItem.price)}</small>
                </div>
                <button
                  type="button"
                  className="btn-close"
                  aria-label="Tutup foto menu"
                  onClick={() => setPreviewItem(null)}
                />
              </div>
              <div className="modal-body p-0 bg-light text-center">
                <img
                  className="img-fluid w-100"
                  style={{ maxHeight: '65vh', objectFit: 'cover' }}
                  src={imageUrl(previewItem.image)}
                  alt={previewItem.name}
                />
              </div>
              <div className="modal-footer flex-column flex-sm-row justify-content-between align-items-stretch align-items-sm-center gap-2">
                <span className="small text-secondary">{previewItem.description}</span>
                <div className="align-self-end align-self-sm-center">{renderOrderAction(previewItem)}</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default Menu
