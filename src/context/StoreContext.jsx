import { createContext, useContext, useMemo, useState, useCallback } from 'react'
import { products } from '../data/products'

const StoreContext = createContext(null)

export function StoreProvider({ children }) {
  const [cart, setCart] = useState([])
  const [wishlist, setWishlist] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const addToCart = useCallback((product, opts = {}) => {
    const { flavor = product.flavors?.[0], size = product.sizes?.[0], qty = 1 } = opts
    setCart((prev) => {
      const key = `${product.slug}-${flavor}-${size}`
      const existing = prev.find((i) => i.key === key)
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + qty } : i))
      }
      return [...prev, { key, slug: product.slug, name: product.name, image: product.image, price: product.price, flavor, size, qty }]
    })
    setCartOpen(true)
  }, [])

  const removeFromCart = useCallback((key) => {
    setCart((prev) => prev.filter((i) => i.key !== key))
  }, [])

  const updateQty = useCallback((key, qty) => {
    setCart((prev) => prev.map((i) => (i.key === key ? { ...i, qty: Math.max(1, qty) } : i)))
  }, [])

  const toggleWishlist = useCallback((slug) => {
    setWishlist((prev) => (prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]))
  }, [])

  const isWishlisted = useCallback((slug) => wishlist.includes(slug), [wishlist])

  const cartCount = useMemo(() => cart.reduce((sum, i) => sum + i.qty, 0), [cart])
  const cartSubtotal = useMemo(() => cart.reduce((sum, i) => sum + i.qty * i.price, 0), [cart])
  const wishlistProducts = useMemo(() => products.filter((p) => wishlist.includes(p.slug)), [wishlist])

  const value = {
    cart, addToCart, removeFromCart, updateQty, cartCount, cartSubtotal,
    wishlist, toggleWishlist, isWishlisted, wishlistProducts,
    cartOpen, setCartOpen, searchOpen, setSearchOpen, menuOpen, setMenuOpen,
  }

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used within StoreProvider')
  return ctx
}
