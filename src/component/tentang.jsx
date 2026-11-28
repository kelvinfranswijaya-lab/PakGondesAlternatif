// Halaman tentang berisi cerita warung, pilar nilai, video profil, galeri modal interaktif, dan lokasi.
import { useState } from 'react'
import { imageUrl, videoUrl } from './media.js'
import { handleSpaLinkClick, pageUrl } from './navigation.js'

const pillars = [
  {
    icon: 'bi-brightness-high-fill',
    label: 'PILAR I',
    title: 'Bahan Baku Segar Setiap Pagi',
    description: 'Ayam dari pemotong higienis bersertifikasi halal. Cabai rawit merah, bawang merah Brebes, dan tomat segar dikirim dari pasar induk setiap subuh.',
  },
  {
    icon: 'bi-award-fill',
    label: 'PILAR II',
    title: 'Cita Rasa Nusantara Otentik',
    description: 'Resep sambal kampoeng Semarang dan Sambal Gondes dimasak dengan minyak kelapa panas. Ketumbar sangrai, lengkuas, dan serai meresap sampai ke tulang.',
  },
  {
    icon: 'bi-mortarboard-fill',
    label: 'PILAR III',
    title: 'Harga Ramah Mahasiswa',
    description: 'Paket hemat komplit: nasi pulen, lalapan melimpah, kremes kriuk, dan es teh jumbo dengan harga bersahabat bagi anak kos.',
  },
]

const storyHighlights = [
  { icon: 'bi-fire', text: 'Sambal Uleg Dadakan' },
  { icon: 'bi-cup-hot-fill', text: 'Nasi Pulen Hangat' },
  { icon: 'bi-wallet2', text: 'Pas di Kantong Pelajar' },
  { icon: 'bi-stars', text: 'Resep Bumbu Ungkep 12 Rempah' },
]

const gallery = [
  { image: 'galeri-1.jpg', alt: 'Ayam geprek sambal rawit', label: 'MENU IKONIK', title: 'Ayam Geprek Sambal Rawit', description: 'Ulegan cabai segar dengan kepedasan level 1 sampai 5.' },
  { image: 'galeri-2.jpg', alt: 'Penyajian di tampah bambu', label: 'TRADISI NUSANTARA', title: 'Penyajian Tampah Bambu Alami', description: 'Alas daun pisang segar menambah aroma harum rempah nusantara.' },
  { image: 'galeri-3.jpg', alt: 'Cobek batu untuk ulegan sambal', label: 'KEAHLIAN TANGAN', title: 'Cobek Batu Gunung Merapi Asli', description: 'Diuleg dadakan setiap pesanan demi kesegaran cita rasa.' },
  { image: 'galeri-4.jpg', alt: 'Ayam digoreng dadakan', label: 'DAPUR PANAS', title: 'Goreng Dadakan Minyak Bersih', description: 'Kulit renyah keemasan dengan daging empuk juicy di dalam.' },
  { image: 'galeri-5.jpg', alt: 'Suasana warung bersama pelanggan', label: 'KELUARGA BESAR', title: 'Kumpul Hangat Sahabat & Kampus', description: 'Tempat istirahat nyaman sehabis jam kuliah dan kerja.' },
  { image: 'galeri-6.jpg', alt: 'Es teh jumbo dan jeruk peras', label: 'PENAWAR PEDAS', title: 'Es Teh Jumbo & Jeruk Peras Asli', description: 'Teh melati Jawa Tengah yang wangi dan pekat.' },
]

function Tentang() {
  const [previewPhoto, setPreviewPhoto] = useState(null)

  return (
    <>
      <section className="hero-editorial py-5 border-bottom">
        <div className="container">
          <p className="section-kicker mb-2">
            Warung UMKM Sejak 2018
          </p>
          <h1 className="mb-3">Tentang Ayam Pak Gondesss</h1>
          <p className="lead text-secondary mb-4" style={{ maxWidth: '720px' }}>
            Kisah perjalanan kuliner ayam geprek &amp; goreng khas Grogol yang digemari mahasiswa sejak 2018.
            Dari gerobak sederhana di Jalan Dr. Susilo Raya hingga titik kumpul santap favorit warga kampus dan perkantoran.
          </p>
          <div className="row row-cols-2 row-cols-lg-4 g-3 g-md-4">
            <div className="col"><div className="card card-elevated text-center p-3 p-md-4 h-100"><b className="d-block text-danger fs-2 font-display">7+</b><span className="small text-secondary">Tahun Melayani Grogol</span></div></div>
            <div className="col"><div className="card card-elevated text-center p-3 p-md-4 h-100"><b className="d-block text-danger fs-2 font-display">350+</b><span className="small text-secondary">Porsi Ayam / Hari</span></div></div>
            <div className="col"><div className="card card-elevated text-center p-3 p-md-4 h-100"><b className="d-block text-danger fs-2 font-display">100%</b><span className="small text-secondary">Bahan Halal &amp; Segar</span></div></div>
            <div className="col"><div className="card card-elevated text-center p-3 p-md-4 h-100"><b className="d-block text-danger fs-2 font-display">4.9 ★</b><span className="small text-secondary">Rating Mahasiswa</span></div></div>
          </div>
        </div>
      </section>

      <section className="section-white py-5 border-bottom">
        <div className="container">
          <div className="row align-items-center g-4 g-lg-5">
            <div className="col-12 col-lg-6">
              <p className="section-kicker mb-2">
                Kisah Warung Kami
              </p>
              <h2 className="mb-3">Menghadirkan Cita Rasa Kampung Halaman di Tengah Dinamika Grogol</h2>
              <p className="text-secondary">
                Berawal pada pertengahan 2018 di sudut ramai Jalan Dr. Susilo Raya, Pak Gondes merintis usaha kuliner dengan niat tulus:
                menyuguhkan olahan ayam yang mengenyangkan sekaligus meninggalkan rindu lewat bumbu ungkep rempah Nusantara dan sambal uleg segar.
              </p>
              <p className="text-secondary mb-0">
                Di tengah kawasan kampus Trisakti, Untar, dan UKRIDA, warung ini tumbuh bersama mahasiswa, dokter koas, dan para komuter Jakarta Barat.
              </p>
            </div>
            <div className="col-12 col-lg-6">
              <div className="row row-cols-1 row-cols-sm-2 g-3 mb-4">
                {storyHighlights.map((item) => (
                  <div className="col" key={item.text}>
                    <div className="card p-3 h-100 d-flex flex-row align-items-center gap-2">
                      <i className={`bi ${item.icon} text-danger fs-5`} aria-hidden="true" />
                      <strong className="small">{item.text}</strong>
                    </div>
                  </div>
                ))}
              </div>
              <blockquote className="bg-white border border-start border-4 border-warning p-4 rounded-3 fst-italic mb-0 shadow-sm">
                &ldquo;Makan enak itu hak semua orang. Di Ayam Pak Gondesss, mahasiswa dan warga sekitar bisa makan kenyang, pedas nikmat, dan tetap hemat!&rdquo;
                <cite className="d-block mt-2 text-danger fw-semibold fst-normal small">
                  Suryanto &ldquo;Pak Gondes&rdquo; &mdash; Pendiri &amp; Peracik Resep Sambal
                </cite>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      <section className="section-canvas py-5 border-bottom">
        <div className="container">
          <div className="mb-4">
            <p className="section-kicker mb-2">
              Integritas Kami
            </p>
            <h2 className="mb-1">3 Pilar Nilai Utama</h2>
            <p className="text-secondary mb-0">
              Komitmen harian demi menjaga kualitas rasa dan kepercayaan ribuan penikmat kuliner di Grogol.
            </p>
          </div>
          <div className="row row-cols-1 row-cols-md-3 g-4">
            {pillars.map((pillar) => (
              <div className="col" key={pillar.label}>
                <article className="card card-elevated p-4 h-100">
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <span className="section-kicker">{pillar.label}</span>
                    <i className={`bi ${pillar.icon} text-danger fs-4`} aria-hidden="true" />
                  </div>
                  <h3 className="h5 mb-2">{pillar.title}</h3>
                  <p className="text-secondary small mb-0">{pillar.description}</p>
                </article>
              </div>
            ))}
          </div>
          <p className="mt-4 mb-0 text-secondary small">
            <i className="bi bi-lightning-charge-fill text-warning me-1" aria-hidden="true" />
            Didukung 12 staf dapur dan pramusaji terlatih, kami menjaga kecepatan hidangan di bawah 10 menit tanpa mengorbankan kualitas.
          </p>
        </div>
      </section>

      <section className="section-white py-5 border-bottom">
        <div className="container">
          <div className="mb-4 text-center">
            <p className="section-kicker mb-2">
              Video Profil
            </p>
            <h2 className="mb-1">Kenali Pak Gondes &amp; Warungnya</h2>
            <p className="text-secondary mb-0">Cerita singkat perjalanan Ayam Pak Gondesss sejak 2018.</p>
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

      <section id="galeri" className="section-canvas py-5 border-bottom">
        <div className="container">
          <div className="mb-4">
            <p className="section-kicker mb-2">
              Dapur &amp; Suasana
            </p>
            <h2 className="mb-1">Galeri Cerita Ayam Pak Gondesss</h2>
            <p className="text-secondary mb-0">Klik foto untuk memperbesar dan melihat detailnya.</p>
          </div>
          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
            {gallery.map((item) => (
              <div className="col" key={item.image}>
                <article className="card card-elevated p-3 h-100 d-flex flex-column">
                  <button
                    type="button"
                    className="btn p-0 border-0 w-100 d-block mb-3 position-relative photo-zoom-trigger"
                    onClick={() => setPreviewPhoto(item)}
                    aria-label={`Perbesar foto ${item.title}`}
                  >
                    <img
                      className="photo img-fluid w-100 object-fit-cover rounded-3"
                      src={imageUrl(item.image)}
                      alt={item.alt}
                      loading="lazy"
                    />
                    <span className="photo-zoom-icon" aria-hidden="true">
                      <i className="bi bi-arrows-angle-expand" />
                    </span>
                  </button>
                  <span className="section-kicker align-self-start mb-1">
                    {item.label}
                  </span>
                  <h3 className="h5 mb-2">{item.title}</h3>
                  <p className="text-secondary small mb-0">{item.description}</p>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-white py-5">
        <div className="container">
          <div className="mb-4">
            <p className="section-kicker mb-2">
              Kunjungi Warung Kami
            </p>
            <h2 className="mb-0">Lokasi Strategis &amp; Fasilitas Lengkap</h2>
          </div>
          <div className="row row-cols-1 row-cols-md-3 g-4">
            <div className="col">
              <div className="card card-elevated p-4 h-100">
                <h3 className="h5 mb-2">Alamat Resmi</h3>
                <p className="mb-2">Jl. Dr. Susilo Raya No. 42, RT.02/RW.05, Kel. Grogol, Kec. Grogol Petamburan, Jakarta Barat 11450</p>
                <p className="small text-secondary mb-0">3 menit jalan kaki dari Halte TransJakarta Grogol / Kampus Trisakti.</p>
              </div>
            </div>
            <div className="col">
              <div className="card card-elevated p-4 h-100">
                <h3 className="h5 mb-2">Jam Operasional</h3>
                <p className="mb-2">Senin - Minggu<br /><strong>10.00 - 22.00 WIB</strong></p>
                <p className="small text-secondary mb-0">Dine-in, Take Away, Delivery Grogol, GoFood, GrabFood &amp; katering box.</p>
              </div>
            </div>
            <div className="col">
              <div className="card card-elevated p-4 h-100">
                <h3 className="h5 mb-2">Fasilitas</h3>
                <ul className="list-unstyled d-grid gap-1 small mb-0">
                  <li><i className="bi bi-check2 text-success me-2" aria-hidden="true" />Free Wi-Fi cepat</li>
                  <li><i className="bi bi-check2 text-success me-2" aria-hidden="true" />Colokan listrik di tiap meja</li>
                  <li><i className="bi bi-check2 text-success me-2" aria-hidden="true" />Ruang makan sejuk &amp; ber-AC</li>
                  <li><i className="bi bi-check2 text-success me-2" aria-hidden="true" />Area parkir motor luas &amp; aman</li>
                  <li><i className="bi bi-check2 text-success me-2" aria-hidden="true" />Wastafel &amp; Musholla bersih</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="d-flex gap-3 flex-wrap mt-4">
            <a
              className="btn btn-danger rounded-pill px-4"
              href={pageUrl('menu')}
              onClick={(event) => handleSpaLinkClick(event, 'menu')}
            >
              Lihat &amp; Pesan Menu
            </a>
            <a
              className="btn btn-outline-danger rounded-pill px-4"
              href={pageUrl('kontak')}
              onClick={(event) => handleSpaLinkClick(event, 'kontak')}
            >
              Reservasi Meja
            </a>
          </div>
        </div>
      </section>

      {previewPhoto && (
        <div
          className="modal d-block bg-dark bg-opacity-75 p-2 p-sm-3"
          tabIndex="-1"
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-modal-title"
          onClick={() => setPreviewPhoto(null)}
        >
          <div className="modal-dialog modal-dialog-centered modal-lg" onClick={(event) => event.stopPropagation()}>
            <div className="modal-content overflow-hidden rounded-4 border-0">
              <div className="modal-header">
                <div>
                  <span className="badge bg-warning-subtle text-warning-emphasis mb-1">{previewPhoto.label}</span>
                  <h2 className="h5 modal-title mb-0" id="gallery-modal-title">{previewPhoto.title}</h2>
                </div>
                <button
                  type="button"
                  className="btn-close"
                  aria-label="Tutup galeri"
                  onClick={() => setPreviewPhoto(null)}
                />
              </div>
              <div className="modal-body p-0 bg-light text-center">
                <img
                  className="img-fluid w-100"
                  style={{ maxHeight: '65vh', objectFit: 'cover' }}
                  src={imageUrl(previewPhoto.image)}
                  alt={previewPhoto.alt}
                />
              </div>
              <div className="modal-footer justify-content-start">
                <span className="small text-secondary">{previewPhoto.description}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default Tentang
