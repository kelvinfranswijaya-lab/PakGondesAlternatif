// Layout bersama bergaya editorial Foody: status toko halus, navbar satu baris bersih, konten utama, dan footer senada.
import { useEffect, useState } from 'react'
import { useCart } from './cart-hook.js'
import { isStoreOpen } from './business-hours.js'
import { handleSpaLinkClick, pageUrl } from './navigation.js'

const CURRENT_YEAR = new Date().getFullYear()

const menuCategoryLinks = [
  { label: 'Semua Menu', anchor: '' },
  { label: 'Paket Spesial', anchor: 'paket-spesial' },
  { label: 'Paket Nasi', anchor: 'paket-nasi' },
  { label: 'Paket Indomie', anchor: 'paket-indomie' },
  { label: 'Ala Carte & Cemilan', anchor: 'ala-carte' },
  { label: 'Aneka Minuman', anchor: 'minuman' },
]

export function SiteLayout({ activePage, children }) {
  const { itemCount } = useCart()
  const [storeOpen, setStoreOpen] = useState(isStoreOpen)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const timer = window.setInterval(() => setStoreOpen(isStoreOpen()), 60_000)
    return () => window.clearInterval(timer)
  }, [])

  function go(event, page, anchor = '') {
    setMobileMenuOpen(false)
    handleSpaLinkClick(event, page, anchor)
  }

  return (
    <>
      <div className={`store-status-bar text-center py-2 px-3 small ${storeOpen ? 'is-open' : 'is-closed'}`} role="status">
        <div className="container d-flex flex-wrap justify-content-center align-items-center column-gap-2 row-gap-1">
          <span className="d-inline-flex align-items-center gap-2 fw-semibold">
            <span className="store-status-dot" aria-hidden="true" />
            <span>{storeOpen ? 'Buka' : 'Tutup'}</span>
          </span>
          <span className="opacity-50 mx-1">&bull;</span>
          <span>10.00 &ndash; 22.00 WIB</span>
          <span className="opacity-50 mx-1 d-none d-sm-inline">&bull;</span>
          <a
            className="text-danger fw-semibold text-decoration-none ms-1 ms-sm-0"
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noreferrer"
          >
            <i className="bi bi-whatsapp me-1 d-sm-none" aria-hidden="true" />
            <span className="d-none d-sm-inline">WA </span>0812-3456-7890
          </a>
          <span className="opacity-50 mx-1 d-none d-md-inline">&bull;</span>
          <span className="d-none d-md-inline text-secondary">Grogol, Jakarta Barat</span>
        </div>
      </div>

      <header className="site-header sticky-top">
        <nav className="navbar navbar-expand-lg py-2 py-lg-3" id="nav" aria-label="Navigasi utama">
          <div className="container">
            <a
              className="navbar-brand py-0 me-2"
              href={pageUrl('beranda')}
              onClick={(event) => go(event, 'beranda')}
            >
              <span className="brand-wordmark d-block fs-4">Pak Gondesss</span>
              <small className="brand-subtitle d-none d-sm-block fw-semibold">KHAS GROGOL PEDAS NIKMAT</small>
            </a>

            <div className="d-flex align-items-center gap-2 gap-sm-3 order-lg-3">
              <a
                className="header-cart-icon-btn"
                href={pageUrl('cart')}
                onClick={(event) => go(event, 'cart')}
                aria-label={`Buka keranjang, ${itemCount} item`}
              >
                <i className="bi bi-bag" aria-hidden="true" />
                {itemCount > 0 && <span className="header-cart-dot">{itemCount}</span>}
              </a>
              <a
                className="btn btn-danger rounded-pill px-3 px-md-4 fw-semibold d-none d-sm-inline-flex align-items-center gap-2"
                href={pageUrl('menu')}
                onClick={(event) => go(event, 'menu')}
              >
                Pesan Menu
              </a>
              <button
                className="navbar-toggler border-0 p-2"
                type="button"
                aria-controls="mainNavbar"
                aria-expanded={mobileMenuOpen}
                aria-label="Buka atau tutup menu navigasi"
                onClick={() => setMobileMenuOpen((open) => !open)}
              >
                <i className={`bi ${mobileMenuOpen ? 'bi-x-lg' : 'bi-list'} fs-4 text-dark`} aria-hidden="true" />
              </button>
            </div>

            <div className={`collapse navbar-collapse order-lg-2 mobile-nav-panel ${mobileMenuOpen ? 'show' : ''}`} id="mainNavbar">
              <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-1 gap-lg-4 pt-1 pt-lg-0">
                <li className="nav-item">
                  <a
                    href={pageUrl('beranda')}
                    onClick={(event) => go(event, 'beranda')}
                    className={`nav-link ${activePage === 'beranda' ? 'active' : ''}`}
                    aria-current={activePage === 'beranda' ? 'page' : undefined}
                  >
                    Beranda
                  </a>
                </li>
                <li className="nav-item dropdown">
                  <button
                    className={`nav-link border-0 bg-transparent d-inline-flex align-items-center gap-2 w-100 w-lg-auto justify-content-between justify-content-lg-start ${activePage === 'menu' ? 'active' : ''}`}
                    type="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    <span>Daftar Menu</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                      <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                  <ul className="dropdown-menu shadow-sm">
                    {menuCategoryLinks.map((link) => (
                      <li key={link.label}>
                        <a
                          className="dropdown-item"
                          href={pageUrl('menu', link.anchor)}
                          onClick={(event) => go(event, 'menu', link.anchor)}
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </li>
                <li className="nav-item">
                  <a
                    href={pageUrl('tentang')}
                    onClick={(event) => go(event, 'tentang')}
                    className={`nav-link ${activePage === 'tentang' ? 'active' : ''}`}
                    aria-current={activePage === 'tentang' ? 'page' : undefined}
                  >
                    Tentang Kami
                  </a>
                </li>
                <li className="nav-item">
                  <a
                    href={pageUrl('kontak')}
                    onClick={(event) => go(event, 'kontak')}
                    className={`nav-link ${activePage === 'kontak' ? 'active' : ''}`}
                    aria-current={activePage === 'kontak' ? 'page' : undefined}
                  >
                    Kontak &amp; Pesan
                  </a>
                </li>
                <li className="nav-item">
                  <a
                    href={pageUrl('admin')}
                    onClick={(event) => go(event, 'admin')}
                    className={`nav-link ${activePage === 'admin' ? 'active' : ''}`}
                    aria-current={activePage === 'admin' ? 'page' : undefined}
                  >
                    Admin
                  </a>
                </li>
                <li className="nav-item d-sm-none pt-2 mt-1 border-top">
                  <a
                    className="btn btn-danger rounded-pill w-100 fw-semibold"
                    href={pageUrl('menu')}
                    onClick={(event) => go(event, 'menu')}
                  >
                    <i className="bi bi-bag-heart me-2" aria-hidden="true" />
                    Pesan Menu Sekarang
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </nav>
      </header>

      <main id="main">{children}</main>

      <footer className="site-footer py-5 text-start">
        <div className="container">
          <div className="row g-4 align-items-stretch">
            <div className="col-12 col-sm-6 col-lg-3">
              <h2 className="h4 mb-3">Ayam Pak Gondesss</h2>
              <p className="footer-muted small">
                Warung UMKM kuliner otentik di Grogol, Jakarta Barat. Ayam goreng &amp; geprek bumbu rempah dengan sambal pedas nampol.
              </p>
              <span className="badge rounded-pill bg-danger text-white fw-bold px-3 py-2">100% HALAL &bull; SEJAK 2018</span>
            </div>
            <div className="col-12 col-sm-6 col-lg-3">
              <h3 className="h6 text-uppercase footer-heading mb-3">Navigasi Cepat</h3>
              <ul className="list-unstyled d-grid gap-2 small mb-0">
                <li><a href={pageUrl('beranda')} onClick={(event) => go(event, 'beranda')}>Beranda</a></li>
                <li><a href={pageUrl('menu')} onClick={(event) => go(event, 'menu')}>Daftar Menu</a></li>
                <li><a href={pageUrl('tentang')} onClick={(event) => go(event, 'tentang')}>Tentang Kami</a></li>
                <li><a href={pageUrl('kontak')} onClick={(event) => go(event, 'kontak')}>Kontak &amp; Pesanan</a></li>
                <li><a href={pageUrl('cart')} onClick={(event) => go(event, 'cart')}>Keranjang Belanja</a></li>
              </ul>
            </div>
            <div className="col-12 col-sm-6 col-lg-3">
              <h3 className="h6 text-uppercase footer-heading mb-3">Jam Operasional</h3>
              <p className="small footer-muted mb-2">
                Setiap Hari (Senin &ndash; Minggu)<br />
                <strong className="text-white">10.00 &ndash; 22.00 WIB</strong>
              </p>
              <p className="small footer-muted mb-0">Melayani Dine-in, Take Away, Delivery Grogol &amp; Katering.</p>
            </div>
            <div className="col-12 col-sm-6 col-lg-3">
              <h3 className="h6 text-uppercase footer-heading mb-3">Kontak &amp; Lokasi</h3>
              <p className="small footer-muted mb-2">
                Jl. Dr. Susilo Raya No. 42, Grogol Petamburan, Jakarta Barat 11450
              </p>
              <p className="small mb-2">
                <a href="https://wa.me/6281234567890" target="_blank" rel="noreferrer" className="fw-semibold footer-wa-link">
                  <i className="bi bi-whatsapp me-2 text-danger" aria-hidden="true" />+62 812-3456-7890
                </a>
              </p>
              <p className="small footer-muted mb-0">
                IG: <a href="https://instagram.com/ayampakgondes" target="_blank" rel="noreferrer">@ayampakgondes</a> &bull;{' '}
                TikTok: <a href="https://tiktok.com/@ayampakgondes" target="_blank" rel="noreferrer">@ayampakgondes</a>
                <br />
                Tersedia di GoFood &amp; GrabFood
              </p>
            </div>
          </div>
          <div className="footer-divider mt-4 pt-3 d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-2 small footer-muted">
            <span>&copy; {CURRENT_YEAR} Ayam Pak Gondesss Grogol. Cita Rasa Nusantara Otentik.</span>
            <a href={pageUrl('admin')} onClick={(event) => go(event, 'admin')}>
              <i className="bi bi-shield-lock me-1" aria-hidden="true" />Panel Admin
            </a>
          </div>
        </div>
      </footer>
    </>
  )
}
