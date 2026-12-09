import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { X, Minus, Plus, Trash2 } from 'lucide-react'
import { useStore } from '../context/StoreContext'

export default function CartDrawer() {
  const { cart, cartOpen, setCartOpen, cartSubtotal, updateQty, removeFromCart } = useStore()

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 300 }}
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-[var(--color-line)] bg-[var(--color-ink)]"
          >
            <div className="flex items-center justify-between border-b border-[var(--color-line)] px-6 py-5">
              <h2 className="font-display text-lg font-bold">Your Cart ({cart.length})</h2>
              <button onClick={() => setCartOpen(false)} className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-white/10">
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <p className="text-[var(--color-muted)]">Your cart is empty.</p>
                  <Link
                    to="/shop"
                    onClick={() => setCartOpen(false)}
                    className="mt-4 rounded-full bg-[var(--color-lime)] px-5 py-2.5 text-sm font-semibold text-black"
                  >
                    Shop Now
                  </Link>
                </div>
              ) : (
                <ul className="space-y-5">
                  {cart.map((item) => (
                    <li key={item.key} className="flex gap-4">
                      <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl border border-[var(--color-line)] bg-[var(--color-panel)]">
                        <img src={item.image} alt={item.name} className="h-full w-full object-contain p-2" />
                      </div>
                      <div className="flex flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="font-medium leading-tight">{item.name}</p>
                            <p className="text-xs text-[var(--color-muted)]">{item.flavor} · {item.size}</p>
                          </div>
                          <button onClick={() => removeFromCart(item.key)} className="text-[var(--color-muted)] hover:text-red-400">
                            <Trash2 size={15} />
                          </button>
                        </div>
                        <div className="mt-2 flex items-center justify-between">
                          <div className="flex items-center gap-2 rounded-full border border-[var(--color-line)] px-2 py-1">
                            <button onClick={() => updateQty(item.key, item.qty - 1)} className="p-1 hover:text-[var(--color-lime)]"><Minus size={12} /></button>
                            <span className="w-4 text-center text-sm">{item.qty}</span>
                            <button onClick={() => updateQty(item.key, item.qty + 1)} className="p-1 hover:text-[var(--color-lime)]"><Plus size={12} /></button>
                          </div>
                          <span className="font-display font-bold">${(item.price * item.qty).toFixed(2)}</span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-[var(--color-line)] px-6 py-5">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-[var(--color-muted)]">Subtotal</span>
                  <span className="font-display text-lg font-bold">${cartSubtotal.toFixed(2)}</span>
                </div>
                <Link
                  to="/cart"
                  onClick={() => setCartOpen(false)}
                  className="magnetic-btn flex w-full items-center justify-center rounded-full bg-[var(--color-lime)] py-3 text-sm font-semibold text-black hover:lime-glow"
                >
                  View Cart & Checkout
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
