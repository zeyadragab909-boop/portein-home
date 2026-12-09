import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { X, ShoppingBag } from 'lucide-react'
import StarRating from './StarRating'
import { useStore } from '../context/StoreContext'

export default function QuickViewModal({ product, onClose }) {
  const { addToCart } = useStore()

  return (
    <AnimatePresence>
      {product && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-2.5rem)] max-w-2xl -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-[var(--color-line)] bg-[var(--color-panel)] p-6 md:p-8"
          >
            <button onClick={onClose} className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full hover:bg-white/10">
              <X size={18} />
            </button>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="aspect-square rounded-xl bg-gradient-to-b from-[#181818] to-[#0d0d0d]">
                <img src={product.image} alt={product.name} className="h-full w-full object-contain p-6" />
              </div>
              <div className="flex flex-col justify-center">
                <p className="text-xs uppercase tracking-wide text-[var(--color-muted)]">{product.subtitle}</p>
                <h3 className="font-display text-2xl font-extrabold">{product.name}</h3>
                <div className="mt-2"><StarRating rating={product.rating} reviewCount={product.reviewCount} /></div>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="font-display text-xl font-bold">${product.price.toFixed(2)}</span>
                  {product.oldPrice && <span className="text-sm text-[var(--color-muted)] line-through">${product.oldPrice.toFixed(2)}</span>}
                </div>
                <p className="mt-3 text-sm text-[var(--color-muted)]">{product.description}</p>
                <div className="mt-6 flex gap-3">
                  <button
                    onClick={() => { addToCart(product); onClose() }}
                    className="magnetic-btn flex flex-1 items-center justify-center gap-2 rounded-full bg-[var(--color-lime)] py-3 text-sm font-semibold text-black"
                  >
                    <ShoppingBag size={15} /> Add to Cart
                  </button>
                  <Link
                    to={`/product/${product.slug}`}
                    onClick={onClose}
                    className="flex items-center justify-center rounded-full border border-[var(--color-line)] px-5 text-sm font-semibold hover:border-[var(--color-lime)] hover:text-[var(--color-lime)]"
                  >
                    Full Details
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
