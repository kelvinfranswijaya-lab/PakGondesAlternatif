// Membuat konteks React agar data keranjang dapat dibagikan ke seluruh komponen.
import { createContext } from 'react'

// Mengekspor anggota kode agar dapat digunakan berkas lain.
export const CartContext = createContext(null)
