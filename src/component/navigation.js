// Membuat URL halaman beserta anchor atau kategori agar navigasi SPA dan URL langsung selalu sinkron.
export const NAVIGATE_EVENT = 'pakgondes:navigate'

export function pageUrl(page, anchor = '') {
  const url = `${import.meta.env.BASE_URL}?page=${page}`
  return anchor ? `${url}#${anchor}` : url
}

export function navigateTo(page, anchor = '') {
  const targetUrl = pageUrl(page, anchor)
  window.history.pushState({}, '', targetUrl)
  window.dispatchEvent(new CustomEvent(NAVIGATE_EVENT, { detail: { page, anchor } }))
}

export function handleSpaLinkClick(event, page, anchor = '') {
  if (
    event.defaultPrevented
    || event.button !== 0
    || event.metaKey
    || event.ctrlKey
    || event.shiftKey
    || event.altKey
  ) {
    return
  }
  event.preventDefault()
  navigateTo(page, anchor)
}
