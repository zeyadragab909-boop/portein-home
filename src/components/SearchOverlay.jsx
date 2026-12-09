import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Search, X } from 'lucide-react'
import { products, categories } from '../data/products'
import { useStore } from '../context/StoreContext'

export default function SearchOverlay() {
  const { searchOpen, setSearchOpen } = useStore()
  const [query, setQuery] = useState('')

  const matchedProducts = useMemo(() => {
    if (!query.trim()) return []
    return products.filter((p) => p.name.toLowerCase().includes(query.toLowerCase())).slice(0, 5)
  }, [query])

  const matchedCategories = useMemo(() => {
    if (!query.trim()) return []
    return categories.filter((c) => c.name.toLowerCase().includes(query.toLowerCase())).slice(0, 4)
  }, [query])

  const close = () => {
    setSearchOpen(false)
    setQuery('')
  }

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] bg-black/90 backdrop-blur-xl"
        >
          <motion.div
            initial={{ y: -24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -24, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto max-w-2xl px-5 pt-28"
          >
            <div className="flex items-center gap-3 border-b border-[var(--color-line)] pb-4">
              <Search size={20} className="text-[var(--color-lime)]" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products, categories..."
                className="w-full bg-transparent font-display text-xl outline-none placeholder:text-[var(--color-muted)]"
              />
              <button onClick={close} className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full hover:bg-white/10">
                <X size={18} />
              </button>
            </div>

            <div className="mt-6 max-h-[60vh] overflow-y-auto">
              {query.trim() && matchedProducts.length === 0 && matchedCategories.length === 0 && (
                <p className="py-8 text-center text-[var(--color-muted)]">No results for "{query}"</p>
              )}

              {matchedCategories.length > 0 && (
                <div className="mb-6">
                  <p className="mb-3 text-xs uppercase tracking-wide text-[var(--color-muted)]">Categories</p>
                  <div className="flex flex-wrap gap-2">
                    {matchedCategories.map((c) => (
                      <Link
                        key={c.slug}
                        to={`/category/${c.slug}`}
                        onClick={close}
                        className="rounded-full border border-[var(--color-line)] px-4 py-2 text-sm hover:border-[var(--color-lime)] hover:text-[var(--color-lime)]"
                      >
                        {c.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {matchedProducts.length > 0 && (
                <div>
                  <p className="mb-3 text-xs uppercase tracking-wide text-[var(--color-muted)]">Products</p>
                  <ul className="space-y-2">
                    {matchedProducts.map((p) => (
                      <li key={p.slug}>
                        <Link
                          to={`/product/${p.slug}`}
                          onClick={close}
                          className="flex items-center gap-4 rounded-xl p-2 transition-colors hover:bg-white/5"
                        >
                          <div className="h-14 w-14 overflow-hidden rounded-lg border border-[var(--color-line)] bg-[var(--color-panel)]">
                            <img src={p.image} alt={p.name} className="h-full w-full object-contain p-1.5" />
                          </div>
                          <div>
                            <p className="font-medium">{p.name}</p>
                            <p className="text-sm text-[var(--color-muted)]">${p.price.toFixed(2)}</p>
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
