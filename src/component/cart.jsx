// Halaman keranjang dengan kontrol stepper, alamat delivery kondisional, saran catatan cepat, struk, dan kirim via WhatsApp.
import { useState } from 'react'
import { useCart } from './cart-hook.js'
import { buildWhatsAppOrderUrl, formatRupiah, readOrders, saveOrders } from './cart-utils.js'
import { handleSpaLinkClick, pageUrl } from './navigation.js'
import { printReceipt } from './receipt.js'

const serviceOptions = [
  { value: 'Take Away', label: 'Take Away', desc: 'Ambil langsung di warung tanpa antre' },
  { value: 'Delivery Grogol', label: 'Delivery Grogol', desc: 'Antar sekitar Trisakti, Untar & Susilo' },
  { value: 'Makan di Tempat', label: 'Makan di Tempat', desc: 'Reservasi meja & makan hangat di warung' },
]

const quickNoteSuggestions = [
  'Pedas Level 3',
  'Pedas Level 5',
  'Sambal dipisah',
  'Tanpa timun',
]

function Cart() {
  const { items, total, updateQuantity, clearCart } = useCart()
  const [customer, setCustomer] = useState({
    name: '',
    phone: '',
    service: 'Take Away',
    address: '',
    notes: '',
  })
  const [order, setOrder] = useState(null)
  const [printError, setPrintError] = useState('')

  function updateCustomer(event) {
    setCustomer({ ...customer, [event.target.name]: event.target.value })
  }

  function appendQuickNote(tag) {
    setCustomer((current) => {
      const existing = current.notes.trim()
      if (existing.toLocaleLowerCase('id-ID').includes(tag.toLocaleLowerCase('id-ID'))) {
        return current
      }
      return { ...current, notes: existing ? `${existing}, ${tag}` : tag }
    })
  }

  function placeOrder(event) {
    event.preventDefault()
    const noteParts = []
    if (customer.service === 'Delivery Grogol' && customer.address.trim()) {
      noteParts.push(`Alamat: ${customer.address.trim()}`)
    }
    if (customer.notes.trim()) {
      noteParts.push(customer.notes.trim())
    }

    const newOrder = {
      id: `PG-${Date.now().toString().slice(-8)}`,
      customer: customer.name.trim(),
      phone: customer.phone.trim(),
      service: customer.service,
      notes: noteParts.join(' | '),
      items: items.map(({ id, name, price, quantity }) => ({ id, name, price, quantity })),
      total,
      status: 'Baru',
      createdAt: new Date().toISOString(),
    }

    saveOrders([newOrder, ...readOrders()])
    clearCart()
    setOrder(newOrder)
  }

  return (
    <>
      <section className="hero-editorial py-4 py-md-5 border-bottom">
        <div className="container">
          <p className="section-kicker mb-2">
            Checkout Pesanan
          </p>
          <h1 className="mb-1">Keranjang Belanja</h1>
          <p className="text-secondary mb-0">
            Atur jumlah porsi, pilih layanan, lalu kirim pesanan ke WhatsApp atau cetak struk.
          </p>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          {order ? (
            <div className="cart-receipt-wrap">
              <article className="card card-elevated p-4 cart-receipt" aria-labelledby="receipt-title">
                <div className="text-center border-bottom pb-3 mb-3">
                  <h2 id="receipt-title" className="h3 mb-1">Ayam Pak Gondesss</h2>
                  <p className="small text-secondary mb-2">Jl. Dr. Susilo Raya No. 42, Grogol</p>
                  <span className="badge bg-success px-3 py-2">
                    <i className="bi bi-check-circle me-1" aria-hidden="true" />
                    Pesanan berhasil dicatat
                  </span>
                </div>
                <dl className="row small mb-3">
                  <dt className="col-5 col-sm-4">No. Pesanan</dt><dd className="col-7 col-sm-8 fw-bold text-break">{order.id}</dd>
                  <dt className="col-5 col-sm-4">Tanggal</dt><dd className="col-7 col-sm-8">{new Date(order.createdAt).toLocaleString('id-ID')}</dd>
                  <dt className="col-5 col-sm-4">Pelanggan</dt><dd className="col-7 col-sm-8 text-break">{order.customer}</dd>
                  <dt className="col-5 col-sm-4">Telepon</dt><dd className="col-7 col-sm-8 text-break">{order.phone}</dd>
                  <dt className="col-5 col-sm-4">Layanan</dt><dd className="col-7 col-sm-8">{order.service}</dd>
                </dl>
                <div className="table-responsive">
                  <table className="table table-sm align-middle">
                    <thead>
                      <tr>
                        <th>Menu</th>
                        <th className="text-center">Qty</th>
                        <th className="text-end">Jumlah</th>
                      </tr>
                    </thead>
                    <tbody>
                      {order.items.map((item) => (
                        <tr key={item.id}>
                          <td>
                            {item.name}
                            <small className="d-block text-secondary">{formatRupiah(item.price)} / item</small>
                          </td>
                          <td className="text-center">{item.quantity}</td>
                          <td className="text-end text-nowrap">{formatRupiah(item.price * item.quantity)}</td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr className="fw-bold">
                        <td colSpan="2">Total</td>
                        <td className="text-end text-nowrap text-danger fs-5">{formatRupiah(order.total)}</td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
                {order.notes && (
                  <p className="small bg-body-tertiary rounded p-2 mb-0">
                    <strong>Catatan:</strong> {order.notes}
                  </p>
                )}
                <p className="text-center small text-secondary border-top pt-3 mt-3 mb-0">
                  Terima kasih telah memesan! Silakan kirim detail ke WhatsApp dapur agar segera diproses.
                </p>
              </article>

              <div className="d-flex flex-column flex-sm-row justify-content-center gap-2 mt-4 receipt-actions">
                <a
                  className="btn btn-success w-100 w-sm-auto"
                  href={buildWhatsAppOrderUrl(order)}
                  target="_blank"
                  rel="noreferrer"
                >
                  <i className="bi bi-whatsapp me-2" aria-hidden="true" />
                  Kirim Pesanan via WhatsApp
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
                <a
                  className="btn btn-outline-danger w-100 w-sm-auto"
                  href={pageUrl('menu')}
                  onClick={(event) => handleSpaLinkClick(event, 'menu')}
                >
                  Pesan Menu Lain
                </a>
              </div>
              {printError && <p className="alert alert-warning mt-3 mb-0 text-center" role="alert">{printError}</p>}
            </div>
          ) : items.length === 0 ? (
            <div className="card card-elevated p-5 text-center mx-auto" style={{ maxWidth: '520px' }}>
              <i className="bi bi-basket3 fs-1 text-danger mb-2" aria-hidden="true" />
              <h2 className="h4">Keranjang masih kosong</h2>
              <p className="text-secondary mb-4">
                Pilih ayam geprek, goreng rempah, atau Indomie favoritmu dari daftar menu.
              </p>
              <a
                className="btn btn-danger align-self-center px-4"
                href={pageUrl('menu')}
                onClick={(event) => handleSpaLinkClick(event, 'menu')}
              >
                Jelajahi Daftar Menu
              </a>
            </div>
          ) : (
            <div className="row g-4 align-items-start">
              <div className="col-lg-7">
                <div className="card card-elevated p-3 p-md-4">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <h2 className="h4 mb-0">Daftar Pesanan ({items.length} jenis)</h2>
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-secondary"
                      onClick={clearCart}
                    >
                      <i className="bi bi-trash me-1" aria-hidden="true" />
                      Kosongkan
                    </button>
                  </div>

                  <div className="d-grid gap-3">
                    {items.map((item) => (
                      <article className="cart-item border rounded-3 p-3" key={item.id}>
                        <div className="d-flex justify-content-between align-items-start gap-3">
                          <div>
                            <h3 className="h6 mb-1">{item.name}</h3>
                            <p className="text-secondary small mb-0">{formatRupiah(item.price)} / porsi</p>
                          </div>
                          <strong className="text-danger text-nowrap fs-6">
                            {formatRupiah(item.price * item.quantity)}
                          </strong>
                        </div>
                        <div className="d-flex align-items-center justify-content-between gap-2 mt-3">
                          <div className="qty-stepper" aria-label={`Ubah jumlah ${item.name}`}>
                            <button
                              type="button"
                              aria-label={`Kurangi ${item.name}`}
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            >
                              &minus;
                            </button>
                            <span>{item.quantity}</span>
                            <button
                              type="button"
                              aria-label={`Tambah ${item.name}`}
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            >
                              +
                            </button>
                          </div>
                          <button
                            className="btn btn-outline-danger btn-sm"
                            type="button"
                            onClick={() => updateQuantity(item.id, 0)}
                            aria-label={`Hapus ${item.name} dari keranjang`}
                          >
                            <i className="bi bi-trash me-1" aria-hidden="true" />
                            Hapus
                          </button>
                        </div>
                      </article>
                    ))}
                  </div>

                  <div className="d-flex justify-content-between align-items-center border-top mt-4 pt-3">
                    <a
                      className="small fw-semibold text-danger text-decoration-none"
                      href={pageUrl('menu')}
                      onClick={(event) => handleSpaLinkClick(event, 'menu')}
                    >
                      <i className="bi bi-plus-circle me-1" aria-hidden="true" />
                      Tambah menu lainnya
                    </a>
                    <div className="text-end">
                      <span className="small text-secondary d-block">Total Pembayaran</span>
                      <span className="text-danger fs-4 fw-bold">{formatRupiah(total)}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-lg-5">
                <form className="card card-elevated p-4 sticky-lg-top" style={{ top: '90px' }} onSubmit={placeOrder}>
                  <h2 className="h4 mb-3">Detail Pemesan</h2>
                  <div className="mb-3">
                    <label className="form-label" htmlFor="customer-name">Nama Lengkap <span className="text-danger">*</span></label>
                    <input
                      className="form-control"
                      id="customer-name"
                      name="name"
                      placeholder="Contoh: Budi Santoso"
                      value={customer.name}
                      onChange={updateCustomer}
                      autoComplete="name"
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label" htmlFor="customer-phone">Nomor WhatsApp / Telepon <span className="text-danger">*</span></label>
                    <input
                      className="form-control"
                      id="customer-phone"
                      name="phone"
                      type="tel"
                      placeholder="Contoh: 081234567890"
                      value={customer.phone}
                      onChange={updateCustomer}
                      autoComplete="tel"
                      required
                    />
                  </div>
                  <fieldset className="mb-3">
                    <legend className="form-label fs-6 mb-2">Pilih Layanan <span className="text-danger">*</span></legend>
                    <div className="d-grid gap-2">
                      {serviceOptions.map((option) => {
                        const selected = customer.service === option.value
                        return (
                          <label
                            key={option.value}
                            className={`service-option-card d-flex align-items-start gap-2 ${selected ? 'is-selected' : ''}`}
                          >
                            <input
                              className="form-check-input mt-1"
                              type="radio"
                              name="service"
                              value={option.value}
                              checked={selected}
                              onChange={updateCustomer}
                            />
                            <span>
                              <strong className="d-block">{option.label}</strong>
                              <small className="text-secondary">{option.desc}</small>
                            </span>
                          </label>
                        )
                      })}
                    </div>
                  </fieldset>

                  {customer.service === 'Delivery Grogol' && (
                    <div className="mb-3">
                      <label className="form-label" htmlFor="customer-address">
                        Alamat Pengiriman (Area Grogol) <span className="text-danger">*</span>
                      </label>
                      <input
                        className="form-control"
                        id="customer-address"
                        name="address"
                        placeholder="Nama kos/gedung, jalan, nomor kamar/lantai"
                        value={customer.address}
                        onChange={updateCustomer}
                        required
                      />
                    </div>
                  )}

                  <div className="mb-3">
                    <label className="form-label" htmlFor="customer-notes">Level Pedas &amp; Catatan</label>
                    <div className="d-flex flex-wrap gap-1 mb-2">
                      {quickNoteSuggestions.map((tag) => (
                        <button
                          key={tag}
                          type="button"
                          className="btn btn-sm btn-outline-secondary rounded-pill"
                          onClick={() => appendQuickNote(tag)}
                        >
                          + {tag}
                        </button>
                      ))}
                    </div>
                    <textarea
                      className="form-control"
                      id="customer-notes"
                      name="notes"
                      rows="3"
                      value={customer.notes}
                      onChange={updateCustomer}
                      placeholder="Tulis level pedas (1-5), sambal dipisah, atau permintaan khusus..."
                    />
                  </div>

                  <button className="btn btn-danger btn-lg rounded-pill w-100" type="submit">
                    Buat Pesanan &bull; {formatRupiah(total)}
                  </button>
                  <p className="small text-secondary mt-2 mb-0 text-center">
                    Struk &amp; tombol kirim ke WhatsApp akan muncul setelah tombol ditekan.
                  </p>
                </form>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  )
}

export default Cart
