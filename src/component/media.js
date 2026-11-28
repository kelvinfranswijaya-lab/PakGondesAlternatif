// Pembungkus aset gambar dan video agar dapat diimpor komponen tanpa memicu peringatan fast-refresh.
const images = import.meta.glob('../images/*', {
  eager: true,
  import: 'default',
  query: '?url',
})

const videos = import.meta.glob('../videos/*', {
  eager: true,
  import: 'default',
  query: '?url',
})

export function imageUrl(fileName) {
  if (!fileName) return ''
  if (
    fileName.startsWith('data:')
    || fileName.startsWith('http://')
    || fileName.startsWith('https://')
    || fileName.startsWith('/')
  ) {
    return fileName
  }
  return images[`../images/${fileName}`] || ''
}

export function videoUrl(fileName) {
  return videos[`../videos/${fileName}`]
}
