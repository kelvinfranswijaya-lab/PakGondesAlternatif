// File utama: memuat bootstrap, stylesheet, dan komponen awal aplikasi React.
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './style.css'
import App from './App.jsx'

// createRoot menghubungkan React ke elemen HTML dengan id="root".
createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* Menampilkan elemen JSX App beserta isi atau propertinya. */}
    <App />
  {/* Menutup elemen JSX berikut. */}
  </StrictMode>
)
