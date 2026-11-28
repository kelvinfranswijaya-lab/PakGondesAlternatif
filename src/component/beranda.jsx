// Halaman beranda bergaya editorial Foody dengan isi lengkap Ayam Pak Gondesss dan warna terang konsisten.
import { imageUrl, videoUrl } from './media.js'
import { useCart } from './cart-hook.js'
import { formatRupiah } from './cart-utils.js'
import { handleSpaLinkClick, pageUrl } from './navigation.js'
import useMenuCatalog from './use-menu-catalog.js'

const featuredMenu = [
  ['nasi-ayam-geprek-sambal-gondes', 'PEDAS NAMPOL'],
  ['nasi-ayam-goreng-sambal-kampoeng', 'KREMES GURIH'],
  ['nasi-ayam-goreng-kalasan', 'MANIS GURIH'],
  ['nasi-ayam-geprek-mozarella-sambal-gondes', 'KEJU LUMER'],
]

const highlights = [
  { icon: 'bi-patch-check-fill', value: '100%', label: 'Bahan Halal' },
  { icon: 'bi-tag-fill', value: 'Rp 12rb', label: 'Mulai Dari' },
  { icon: 'bi-star-fill', value: '4.9 ★', label: '1.500+ Ulasan' },
  { icon: 'bi-mortarboard-fill', value: 'Promo', label: 'Pelajar Trisakti / Untar / Ukrida' },
]

const storyPoints = [
  { icon: 'bi-fire', title: 'Bumbu Alami', desc: 'Rempah asli Nusantara tanpa perisa instan.' },
  { icon: 'bi-wallet2', title: 'Harga Pelajar', desc: 'Kenyang puas tanpa boros.' },
  { icon: 'bi-heart-fill', title: 'Pelayanan Ramah', desc: 'Hangat layaknya makan di rumah.' },
  { icon: 'bi-clock-history', title: 'Sejak 2018', desc: 'Menemani anak kos & pekerja Grogol.' },
]

function KartuFavorit({ item, label, quantity, onAdd, onUpdateQuantity }) {
  const unavailable = item.available === false
  const src = item.image ? imageUrl(item.image) : imageUrl('geprek-gondes.jpg')

  return (
    <div className="col">
      <article className="card card-elevated p-3 h-100 d-flex flex-column text-start">
        <div className="position-relative mb-3">
          <img
            className="photo img-fluid w-100 object-fit-cover rounded-3"
            src={src}
            alt={item.name}
            loading="lazy"
          />
          {unavailable && (
            <span className="badge text-bg-secondary position-absolute top-0 end-0 m-2">Habis</span>
          )}
        </div>

        <span className="section-kicker mb-1">{label}</span>
        <h3 className="h6 mb-1">{item.name}</h3>
        <p className="text-secondary small mb-3 flex-grow-1">{item.description}</p>

        <div className="d-flex align-items-center justify-content-between gap-2 pt-2 border-top mt-auto">
          <span className="fw-bold text-dark">{formatRupiah(item.price)}</span>
          {unavailable ? (
            <span className="badge text-bg-secondary">Habis</span>
          ) : quantity > 0 ? (
            <div className="qty-stepper" aria-label={`Jumlah ${item.name}`}>
              <button
                type="button"
                aria-label={`Kurangi ${item.name}`}
                onClick={() => onUpdateQuantity(item.id, quantity - 1)}
              >
                &minus;
              </button>
              <span>{quantity}</span>
              <button
                type="button"
                aria-label={`Tambah ${item.name}`}
                onClick={() => onUpdateQuantity(item.id, quantity + 1)}
              >
                +
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="btn btn-sm btn-danger rounded-pill px-3"
              onClick={() => onAdd({ id: item.id, name: item.name, price: item.price })}
            >
              <i className="bi bi-plus-lg me-1" aria-hidden="true" />
              Pesan
            </button>
          )}
        </div>
      </article>
    </div>
  )
}

function Beranda() {
  const [menuItems] = useMenuCatalog()
  const { items, addItem, updateQuantity } = useCart()
  const quantityMap = Object.fromEntries(items.map((item) => [item.id, item.quantity]))

  const favorites = featuredMenu
    .map(([id, label]) => {
      const item = menuItems.find((menuItem) => menuItem.id === id)
      return item ? { item, label } : null
    })
    .filter(Boolean)

  return (
    <>
      <section className="hero-editorial py-4 py-lg-5">
        <div className="container">
          <div className="row align-items-center g-4 g-lg-5">
            <div className="col-12 col-lg-6 text-center text-lg-start">
              <p className="section-kicker mb-2">
                Sambal Uleg Bawang &amp; Rawit Merah Asli
              </p>
              <h1 className="hero-title mb-3">
                Ayam Lezat, <span className="text-danger">Sambal Gondes</span>, Harga Bersahabat.
              </h1>
              <p className="text-secondary mb-4 mx-auto mx-lg-0" style={{ maxWidth: '520px' }}>
                Kuliner ayam goreng &amp; geprek khas racikan Pak Gondes di Grogol, Jakarta Barat.
                Sambal uleg pedas mantap, porsi mengenyangkan, dan harga ramah kantong mahasiswa &amp; keluarga!
              </p>

              <div className="d-flex gap-2 gap-sm-3 flex-wrap justify-content-center justify-content-lg-start mb-4">
                <a
                  className="btn btn-danger rounded-pill px-4 py-2 fw-semibold"
                  href={pageUrl('menu')}
                  onClick={(event) => handleSpaLinkClick(event, 'menu')}
                >
                  Lihat Menu Lengkap
                </a>
                <a
                  className="btn btn-pill-soft rounded-pill px-4 py-2 fw-semibold"
                  href={pageUrl('kontak')}
                  onClick={(event) => handleSpaLinkClick(event, 'kontak')}
                >
                  Pesan Sekarang
                </a>
              </div>

              <div className="pt-2">
                <div className="small fw-semibold text-dark mb-2">Ulasan Pelanggan Grogol</div>
                <div className="d-flex align-items-center justify-content-center justify-content-lg-start gap-3">
                  <div className="review-avatars" aria-hidden="true">
                    <span className="review-avatar bg-danger text-white">TR</span>
                    <span className="review-avatar bg-warning text-dark">UN</span>
                    <span className="review-avatar bg-dark text-white">UK</span>
                    <span className="review-avatar bg-white text-dark border">+1.5k</span>
                  </div>
                  <div className="lh-sm text-start">
                    <div className="text-warning small" aria-label="Rating 4.9 dari 5 bintang">
                      <i className="bi bi-star-fill" aria-hidden="true" />
                      <i className="bi bi-star-fill ms-1" aria-hidden="true" />
                      <i className="bi bi-star-fill ms-1" aria-hidden="true" />
                      <i className="bi bi-star-fill ms-1" aria-hidden="true" />
                      <i className="bi bi-star-fill ms-1" aria-hidden="true" />
                      <span className="text-dark fw-bold ms-2">4.9</span>
                    </div>
                    <small className="text-secondary">1.500+ ulasan mahasiswa &amp; warga</small>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-12 col-lg-6">
              <div className="hero-plate-wrap">
                <img
                  className="hero-cobek-img"
                  src={imageUrl('hero-cobek.png')}
                  alt="Ayam geprek sambal Gondes di cobek khas Pak Gondes"
                  fetchPriority="high"
                />
                <div className="hero-discount-card">
                  <span className="hero-discount-icon" aria-hidden="true">
                    <i className="bi bi-percent" />
                  </span>
                  <div>
                    <strong className="d-block fs-5 text-dark lh-sm">Mulai Rp 12rb</strong>
                    <small className="text-secondary d-block lh-sm mt-1">
                      <span className="text-danger fw-semibold">Promo Pelajar</span> Trisakti, Untar &amp; Ukrida
                    </small>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-5 mt-3">
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-2 mb-3">
              <div>
                <p className="section-kicker mb-1">Pilihan Paling Nagih</p>
                <h2 className="mb-1">Menu Favorit Pilihan Pelanggan</h2>
                <p className="text-secondary small mb-0">
                  Paling sering dipesan oleh mahasiswa dan warga Grogol. Daging ayam empuk bumbu meresap berpadu lauk hangat khas Nusantara.
                </p>
              </div>
              <a
                className="btn btn-outline-danger rounded-pill px-4 text-nowrap align-self-start align-self-md-end"
                href={pageUrl('menu')}
                onClick={(event) => handleSpaLinkClick(event, 'menu')}
              >
                Lihat Semua Menu ({menuItems.length}+ Varian) &rarr;
              </a>
            </div>

            <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-4 pt-2">
              {favorites.map(({ item, label }) => (
                <KartuFavorit
                  key={item.id}
                  item={item}
                  label={label}
                  quantity={quantityMap[item.id] || 0}
                  onAdd={addItem}
                  onUpdateQuantity={updateQuantity}
                />
              ))}
            </div>
          </div>

          <div className="row row-cols-2 row-cols-lg-4 g-3 g-md-4 mt-4 pt-2">
            {highlights.map((entry) => (
              <div className="col" key={entry.label}>
                <div className="card-elevated text-center p-3 p-md-4 h-100">
                  <i className={`bi ${entry.icon} text-danger fs-4 mb-2 d-block`} aria-hidden="true" />
                  <b className="d-block text-danger fs-3 font-serif">{entry.value}</b>
                  <span className="small text-secondary">{entry.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-white py-5 border-top border-bottom">
        <div className="container">
          <div className="row align-items-center g-4 g-lg-5">
            <div className="col-12 col-lg-6">
              <p className="section-kicker mb-2">
                Kisah Kami
              </p>
              <h2 className="mb-3">Dari Gerobak Sederhana Hingga Menjadi Rumah Kedua di Grogol</h2>
              <p className="text-secondary mb-4">
                Berawal dari kecintaan Pak Gondes meracik bumbu rempah ayam tradisional dan sambal korek pedas segar di kawasan Grogol Petamburan. Setiap potong ayam dimarinasi bumbu rempah alami, digoreng pada suhu yang pas sehingga kulit renyah dan dagingnya tetap empuk berjus.
              </p>
              <a
                className="btn btn-outline-danger rounded-pill px-4"
                href={pageUrl('tentang')}
                onClick={(event) => handleSpaLinkClick(event, 'tentang')}
              >
                Pelajari Cerita Kami Selengkapnya
              </a>
            </div>
            <div className="col-12 col-lg-6">
              <div className="row row-cols-1 row-cols-sm-2 g-3">
                {storyPoints.map((point) => (
                  <div className="col" key={point.title}>
                    <div className="card-elevated p-3 h-100">
                      <div className="d-flex align-items-center gap-2 mb-1">
                        <i className={`bi ${point.icon} text-danger fs-5`} aria-hidden="true" />
                        <strong className="fs-6">{point.title}</strong>
                      </div>
                      <p className="small text-secondary mb-0">{point.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-canvas py-5">
        <div className="container">
          <div className="mb-4 text-center">
            <p className="section-kicker mb-2">
              Intip Dapur Kami
            </p>
            <h2 className="mb-2">Lihat Sambal Gondes Diuleg &amp; Ayam Digoreng Dadakan</h2>
            <p className="text-secondary mb-0">Tonton langsung proses di balik setiap porsi ayam Pak Gondes.</p>
          </div>
          <div className="card-elevated p-2 p-md-3 mx-auto" style={{ maxWidth: '960px' }}>
            <div className="ratio ratio-16x9 overflow-hidden rounded-4 bg-light">
              <video
                className="w-100 h-100 object-fit-contain"
                controls
                playsInline
                preload="metadata"
                poster={imageUrl('video-poster.jpg') || imageUrl('geprek-gondes.jpg')}
              >
                <source src={videoUrl('profil.mp4')} type="video/mp4" />
                Browser Anda tidak mendukung video. <a href={videoUrl('profil.mp4')}>Unduh video</a>.
              </video>
            </div>
          </div>
        </div>
      </section>

      <section className="section-white py-5 border-top">
        <div className="container">
          <div className="mb-4">
            <p className="section-kicker mb-2">
              Kunjungi Warung Kami
            </p>
            <h2 className="mb-1">Lokasi &amp; Jam Operasional</h2>
            <p className="text-secondary mb-0">Hanya 5 menit dari kampus Trisakti dan Mall Ciputra Jakarta.</p>
          </div>
          <div className="row row-cols-1 row-cols-md-3 g-4">
            <div className="col">
              <div className="card-elevated p-4 h-100 d-flex flex-column">
                <h3 className="h5 mb-2"><i className="bi bi-geo-alt-fill text-danger me-2" aria-hidden="true" />Ayam Pak Gondesss Grogol</h3>
                <p className="text-secondary mb-3">Jl. Dr. Susilo Raya No. 42<br />Grogol Petamburan, Jakarta Barat 11450</p>
                <a
                  className="small fw-semibold text-danger text-decoration-none mt-auto"
                  href="https://www.google.com/maps/search/?api=1&query=Jl.+Dr.+Susilo+Raya+No.+42+Grogol+Petamburan+Jakarta+Barat"
                  target="_blank"
                  rel="noreferrer"
                >
                  Buka di Google Maps &rarr;
                </a>
              </div>
            </div>
            <div className="col">
              <div className="card-elevated p-4 h-100">
                <h3 className="h5 mb-2"><i className="bi bi-clock-fill text-danger me-2" aria-hidden="true" />Jam Operasional</h3>
                <p className="mb-2">Senin - Minggu (tanpa libur)<br /><strong>10.00 - 22.00 WIB</strong></p>
                <p className="small text-secondary mb-0">Jam ramai: 12.00 - 14.00 &amp; 18.30 - 20.30</p>
              </div>
            </div>
            <div className="col">
              <div className="card-elevated p-4 h-100">
                <h3 className="h5 mb-2"><i className="bi bi-stars text-danger me-2" aria-hidden="true" />Fasilitas</h3>
                <ul className="list-unstyled d-grid gap-1 small text-secondary mb-0">
                  <li><i className="bi bi-check2 text-danger me-2" aria-hidden="true" />Wi-Fi cepat gratis</li>
                  <li><i className="bi bi-check2 text-danger me-2" aria-hidden="true" />Banyak colokan listrik</li>
                  <li><i className="bi bi-check2 text-danger me-2" aria-hidden="true" />Ruang makan sejuk &amp; ber-AC</li>
                  <li><i className="bi bi-check2 text-danger me-2" aria-hidden="true" />Parkir motor aman</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="d-flex gap-3 flex-wrap mt-4">
            <a
              className="btn btn-danger rounded-pill px-4"
              href={pageUrl('kontak')}
              onClick={(event) => handleSpaLinkClick(event, 'kontak')}
            >
              Form Kontak Pesanan &rarr;
            </a>
            <a
              className="btn btn-outline-danger rounded-pill px-4"
              href={pageUrl('menu')}
              onClick={(event) => handleSpaLinkClick(event, 'menu')}
            >
              Lihat Daftar Menu
            </a>
          </div>
        </div>
      </section>
    </>
  )
}

export default Beranda
