// Halaman kontak menyediakan informasi lokasi, WhatsApp cepat, serta formulir reservasi atau pemesanan cepat satuan.
import { useState } from 'react'
import { buildWhatsAppOrderUrl, formatRupiah, readOrders, saveOrders } from './cart-utils.js'
import { handleSpaLinkClick, pageUrl } from './navigation.js'
import { createContactOrder, getMenuByCategory } from './order-menu.js'
import { printReceipt } from './receipt.js'
import useMenuCatalog from './use-menu-catalog.js'

const quickTags = ['Level 3', 'Level 5 Nampol', 'Sambal dipisah', 'Tanpa timun']

function KontakPesan() {
  const [menuItems] = useMenuCatalog()
  const menuByCategory = getMenuByCategory(menuItems)
  const [nama, setNama] = useState('')
  const [telepon, setTelepon] = useState('')
  const [jumlah, setJumlah] = useState(1)
  const [kategori, setKategori] = useState('')
  const [menu, setMenu] = useState('')
  const [layanan, setLayanan] = useState('Makan di Tempat')
  const [alamat, setAlamat] = useState('')
  const [catatan, setCatatan] = useState('')
  const [order, setOrder] = useState(null)
  const [printError, setPrintError] = useState('')
  const selectedMenu = menuItems.find((item) => item.category === kategori && item.name === menu)

  function appendTag(tag) {
    setCatatan((prev) => {
      const trimmed = prev.trim()
      if (trimmed.toLocaleLowerCase('id-ID').includes(tag.toLocaleLowerCase('id-ID'))) {
        return prev
      }
      return trimmed ? `${trimmed}, ${tag}` : tag
    })
  }

  function submitOrder(event) {
    event.preventDefault()
    if (!menuByCategory[kategori]?.includes(menu)) {
      return
    }

    const combinedNotes = [
      layanan === 'Delivery Grogol' && alamat.trim() ? `Alamat: ${alamat.trim()}` : '',
      catatan.trim(),
    ].filter(Boolean).join(' | ')

    const newOrder = createContactOrder({
      category: kategori,
      menu,
      customer: nama,
      phone: telepon,
      quantity: jumlah,
      service: layanan,
      notes: combinedNotes,
    })
    saveOrders([newOrder, ...readOrders()])
    setOrder(newOrder)
  }

  function resetForm() {
    setOrder(null)
    setPrintError('')
    setNama('')
    setTelepon('')
    setJumlah(1)
    setKategori('')
    setMenu('')
    setLayanan('Makan di Tempat')
    setAlamat('')
    setCatatan('')
  }

  return (
    <>
      <section className="hero-editorial py-4 py-md-5 border-bottom">
        <div className="container">
          <p className="section-kicker mb-2">
            Reservasi &amp; Layanan Pelanggan
          </p>
          <h1 className="mb-2">Kontak, Lokasi &amp; Pesan Cepat</h1>
          <p className="text-secondary mb-3">
            Gunakan halaman ini untuk reservasi meja, pesanan acara/katering kampus, atau pemesanan cepat.
          </p>
          <div className="alert alert-light border d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-2 mb-0">
            <span className="small">
              <i className="bi bi-basket3 text-danger me-2" aria-hidden="true" />
              Ingin memesan <strong>banyak menu berbeda sekaligus</strong>? Gunakan katalog menu &amp; keranjang.
            </span>
            <a
              className="btn btn-sm btn-danger text-nowrap align-self-start align-self-md-center"
              href={pageUrl('menu')}
              onClick={(event) => handleSpaLinkClick(event, 'menu')}
            >
              Buka Katalog Menu &rarr;
            </a>
          </div>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <div className="row g-4 align-items-start">
            <div className="col-lg-8">
              {order ? (
                <section className="card card-elevated p-4" aria-labelledby="order-success-title">
                  <span className="badge bg-success align-self-start mb-2">Pesanan berhasil dicatat</span>
                  <h2 id="order-success-title" className="mb-2">Pesanan Anda Sudah Masuk</h2>
                  <p className="mb-1">Nomor pesanan: <strong>{order.id}</strong></p>
                  <p className="mb-2">
                    {order.items[0].name} &times; {order.items[0].quantity} &mdash;{' '}
                    <strong className="text-danger">{formatRupiah(order.total)}</strong>
                  </p>
                  {order.notes && <p className="small text-secondary mb-3">Catatan: {order.notes}</p>}
                  <div className="d-flex flex-column flex-sm-row gap-2">
                    <a
                      className="btn btn-success w-100 w-sm-auto"
                      href={buildWhatsAppOrderUrl(order)}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <i className="bi bi-whatsapp me-1" aria-hidden="true" />
                      Kirim ke WhatsApp
                    </a>
                    <button
                      className="btn btn-danger w-100 w-sm-auto"
                      type="button"
                      onClick={() => setPrintError(
                        printReceipt(order) ? '' : 'Jendela cetak diblokir browser. Izinkan pop-up lalu coba lagi.',
                      )}
                    >
                      <i className="bi bi-printer me-1" aria-hidden="true" />
                      Cetak Struk
                    </button>
                    <button className="btn btn-outline-danger w-100 w-sm-auto" type="button" onClick={resetForm}>
                      Buat Pesanan Lain
                    </button>
                  </div>
                  {printError && <p className="alert alert-warning mt-3 mb-0" role="alert">{printError}</p>}
                </section>
              ) : (
                <form className="card card-elevated p-4" onSubmit={submitOrder}>
                  <p className="section-kicker mb-2">
                    Formulir Pesan Cepat / Reservasi
                  </p>
                  <h2 className="mb-1">Detail Pemesanan Anda</h2>
                  <p className="text-secondary small mb-4">
                    Cocok untuk pesan 1 paket cepat, reservasi meja, atau konsultasi nasi box (&gt;15 porsi).
                  </p>

                  <div className="row g-3 mb-3">
                    <div className="col-md-6">
                      <label className="form-label" htmlFor="nama">Nama Lengkap <span className="text-danger">*</span></label>
                      <input
                        type="text"
                        className="form-control"
                        id="nama"
                        name="nama"
                        placeholder="Contoh: Budi Santoso"
                        value={nama}
                        onChange={(event) => setNama(event.target.value)}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label" htmlFor="wa">Nomor WhatsApp / Telepon <span className="text-danger">*</span></label>
                      <input
                        type="tel"
                        className="form-control"
                        id="wa"
                        name="wa"
                        placeholder="Contoh: 081234567890"
                        value={telepon}
                        onChange={(event) => setTelepon(event.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="row g-3 mb-3">
                    <div className="col-md-6">
                      <label className="form-label" htmlFor="kategori">Kategori Menu <span className="text-danger">*</span></label>
                      <select
                        className="form-select"
                        id="kategori"
                        name="kategori"
                        required
                        value={kategori}
                        onChange={(event) => {
                          setKategori(event.target.value)
                          setMenu('')
                        }}
                      >
                        <option value="">-- Pilih Kategori --</option>
                        {Object.keys(menuByCategory).map((category) => (
                          <option key={category} value={category}>{category}</option>
                        ))}
                      </select>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label" htmlFor="menu">Menu Spesifik <span className="text-danger">*</span></label>
                      <select
                        className="form-select"
                        id="menu"
                        name="menu"
                        required
                        disabled={!kategori}
                        value={menu}
                        onChange={(event) => setMenu(event.target.value)}
                      >
                        <option value="">{kategori ? '-- Pilih Menu --' : 'Pilih kategori dahulu'}</option>
                        {(menuByCategory[kategori] || []).map((menuName) => (
                          <option key={menuName} value={menuName}>{menuName}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label" htmlFor="jumlah">Jumlah Porsi / Box <span className="text-danger">*</span></label>
                    <input
                      type="number"
                      className="form-control"
                      id="jumlah"
                      name="jumlah"
                      value={jumlah}
                      onChange={(event) => setJumlah(Math.max(1, Number(event.target.value)))}
                      min="1"
                      required
                    />
                    <p className="small text-secondary mt-2 mb-0">
                      Harga satuan: {selectedMenu ? formatRupiah(selectedMenu.price) : 'Pilih kategori dan menu'}
                      {selectedMenu && <> &bull; Subtotal: <strong className="text-danger">{formatRupiah(selectedMenu.price * jumlah)}</strong></>}
                    </p>
                  </div>

                  <fieldset className="mb-3">
                    <legend className="form-label fs-6 mb-2">Jenis Layanan <span className="text-danger">*</span></legend>
                    <div className="row g-2">
                      {[
                        { value: 'Makan di Tempat', desc: 'Reservasi meja warung' },
                        { value: 'Take Away', desc: 'Ambil langsung tanpa antre' },
                        { value: 'Delivery Grogol', desc: 'Antar ke kos/kampus' },
                      ].map((opt) => (
                        <div className="col-12 col-sm-4" key={opt.value}>
                          <label className={`service-option-card d-block h-100 ${layanan === opt.value ? 'is-selected' : ''}`}>
                            <div className="form-check mb-0">
                              <input
                                className="form-check-input"
                                type="radio"
                                name="layanan"
                                value={opt.value}
                                checked={layanan === opt.value}
                                onChange={(event) => setLayanan(event.target.value)}
                              />
                              <span className="form-check-label">
                                <strong className="d-block small">{opt.value}</strong>
                                <small className="text-secondary d-block">{opt.desc}</small>
                              </span>
                            </div>
                          </label>
                        </div>
                      ))}
                    </div>
                  </fieldset>

                  {layanan === 'Delivery Grogol' && (
                    <div className="mb-3">
                      <label className="form-label" htmlFor="alamat-delivery">Alamat Pengiriman <span className="text-danger">*</span></label>
                      <input
                        type="text"
                        className="form-control"
                        id="alamat-delivery"
                        placeholder="Contoh: Kos Susilo Blok B No. 12, Grogol"
                        value={alamat}
                        onChange={(event) => setAlamat(event.target.value)}
                        required
                      />
                    </div>
                  )}

                  <div className="mb-3">
                    <label className="form-label" htmlFor="catatan">Level Pedas &amp; Catatan Khusus</label>
                    <div className="d-flex flex-wrap gap-1 mb-2">
                      {quickTags.map((tag) => (
                        <button
                          key={tag}
                          type="button"
                          className="btn btn-sm btn-outline-secondary rounded-pill"
                          onClick={() => appendTag(tag)}
                        >
                          + {tag}
                        </button>
                      ))}
                    </div>
                    <textarea
                      className="form-control"
                      id="catatan"
                      name="catatan"
                      rows="3"
                      value={catatan}
                      onChange={(event) => setCatatan(event.target.value)}
                      placeholder="Level pedas 1-5, jam kedatangan reservasi, atau catatan lainnya..."
                    />
                  </div>

                  <div className="mb-3">
                    <label className="d-flex align-items-start gap-2 small">
                      <input className="form-check-input mt-1" type="checkbox" name="setuju" required />
                      <span>Saya menyetujui detail pesanan sudah benar.</span>
                    </label>
                  </div>

                  <button className="btn btn-danger btn-lg rounded-pill w-100" type="submit">
                    Buat Pesanan {selectedMenu ? `• ${formatRupiah(selectedMenu.price * jumlah)}` : ''}
                  </button>
                </form>
              )}
            </div>

            <aside className="col-lg-4">
              <div className="d-flex flex-column gap-4">
                <div className="card card-elevated p-0 overflow-hidden">
                  <div className="ratio ratio-4x3">
                    <iframe
                      title="Lokasi Ayam Pak Gondesss, Jl. Dr. Susilo Raya No. 42, Grogol"
                      src="https://www.google.com/maps?q=Jl.+Dr.+Susilo+Raya+No.+42+Grogol+Petamburan+Jakarta+Barat&output=embed"
                      className="border-0"
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                </div>

                <div className="card card-elevated p-4">
                  <p className="section-kicker mb-2">Fast Response</p>
                  <h2 className="h4 mb-3">Kontak &amp; Jam Layanan</h2>
                  <div className="d-flex justify-content-between align-items-start gap-3 border-bottom py-2">
                    <strong>Jam Buka</strong>
                    <span className="text-end">10:00 - 22:00 WIB<br /><small className="text-secondary">Senin - Minggu</small></span>
                  </div>
                  <div className="d-flex justify-content-between align-items-center gap-3 py-2 border-bottom">
                    <strong>WhatsApp</strong>
                    <a
                      className="text-success fw-semibold text-decoration-none text-nowrap"
                      href="https://wa.me/6281234567890"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <i className="bi bi-whatsapp me-1" aria-hidden="true" />
                      +62 812-3456-7890
                    </a>
                  </div>
                  <p className="small text-secondary mt-3 mb-3">
                    Gratis antar radius 1 km untuk mahasiswa, kosan Susilo, Makaliwe, dan sekitarnya (minimal 2 porsi).
                  </p>
                  <a
                    className="btn btn-success w-100"
                    href="https://wa.me/6281234567890?text=Halo%20Ayam%20Pak%20Gondesss%2C%20saya%20mau%20tanya%20menu%20atau%20reservasi."
                    target="_blank"
                    rel="noreferrer"
                  >
                    <i className="bi bi-whatsapp me-2" aria-hidden="true" />
                    Chat WhatsApp Admin
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}

export default KontakPesan
