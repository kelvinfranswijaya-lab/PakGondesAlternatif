// Provider keranjang menyimpan item, menghitung jumlah, menyimpan data lokal, dan menampilkan notifikasi tambah item.
import { useEffect, useState } from 'react'
import { CartContext } from './cart-context.js'

const CART_STORAGE_KEY = 'pakgondes_cart'

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || '[]'))
  const [toastMessage, setToastMessage] = useState('')

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
  }, [items])

  useEffect(() => {
    if (!toastMessage) return undefined
    const timer = window.setTimeout(() => setToastMessage(''), 2400)
    return () => window.clearTimeout(timer)
  }, [toastMessage])

  function addItem(product, amount = 1) {
    setItems((currentItems) => {
      const existing = currentItems.find((item) => item.id === product.id)
      if (existing) {
        return currentItems.map((item) => (
          item.id === product.id ? { ...item, quantity: item.quantity + amount } : item
        ))
      }
      return [...currentItems, { ...product, quantity: amount }]
    })
    setToastMessage(`${product.name} ditambahkan ke keranjang`)
  }

  function updateQuantity(id, quantity) {
    setItems((currentItems) => (
      quantity > 0
        ? currentItems.map((item) => (item.id === id ? { ...item, quantity } : item))
        : currentItems.filter((item) => item.id !== id)
    ))
  }

  function clearCart() {
    setItems([])
  }

  const itemCount = items.reduce((total, item) => total + item.quantity, 0)
  const total = items.reduce((amount, item) => amount + item.price * item.quantity, 0)

  return (
    <CartContext.Provider value={{ items, itemCount, total, addItem, updateQuantity, clearCart }}>
      {children}
      {toastMessage && (
        <div className="cart-toast px-3 py-2 d-flex align-items-center gap-2 small fw-semibold" role="status" aria-live="polite">
          <i className="bi bi-check-circle-fill" aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}
    </CartContext.Provider>
  )
}
