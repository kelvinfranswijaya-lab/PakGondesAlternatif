// Pengatur halaman utama dengan navigasi SPA, sinkronisasi URL ?page=..., dan provider keranjang.
import { useEffect, useState } from 'react'
import Beranda from './component/beranda.jsx'
import KontakPesan from './component/kontak_pesan.jsx'
import Menu from './component/menu.jsx'
import Tentang from './component/tentang.jsx'
import { SiteLayout } from './component/index.jsx'
import Cart from './component/cart.jsx'
import Admin from './component/admin.jsx'
import { CartProvider } from './component/cart-context.jsx'
import { NAVIGATE_EVENT } from './component/navigation.js'

const pages = {
  beranda: { title: 'Beranda', component: Beranda },
  menu: { title: 'Daftar Menu', component: Menu },
  tentang: { title: 'Tentang Kami', component: Tentang },
  kontak: { title: 'Kontak & Pesanan', component: KontakPesan },
  cart: { title: 'Keranjang Belanja', component: Cart },
  admin: { title: 'Admin Panel', component: Admin },
}

function getLocationState() {
  const requestedPage = new URLSearchParams(window.location.search).get('page')
  return {
    page: pages[requestedPage] ? requestedPage : 'beranda',
    anchor: window.location.hash.replace(/^#/, ''),
  }
}

function App() {
  const [locationState, setLocationState] = useState(getLocationState)
  const { page, anchor } = locationState
  const { title, component: Page } = pages[page]

  useEffect(() => {
    function syncLocation() {
      setLocationState(getLocationState())
    }

    window.addEventListener('popstate', syncLocation)
    window.addEventListener(NAVIGATE_EVENT, syncLocation)
    return () => {
      window.removeEventListener('popstate', syncLocation)
      window.removeEventListener(NAVIGATE_EVENT, syncLocation)
    }
  }, [])

  useEffect(() => {
    document.title = `${title} | Ayam Pak Gondesss`
  }, [title])

  useEffect(() => {
    if (anchor) {
      const target = document.getElementById(anchor)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [page, anchor])

  return (
    <CartProvider>
      {page === 'admin' ? (
        <Page />
      ) : (
        <SiteLayout activePage={page}>
          <Page key={page === 'menu' ? anchor : page} activeAnchor={anchor} />
        </SiteLayout>
      )}
    </CartProvider>
  )
}

export default App
