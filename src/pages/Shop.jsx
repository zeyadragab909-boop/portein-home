import { useMemo, useState } from 'react'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import Reveal from '../components/Reveal'
import ProductCard from '../components/ProductCard'
import QuickViewModal from '../components/QuickViewModal'
import { products, categories } from '../data/products'

const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
]

export default function Shop() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [sort, setSort] = useState('featured')
  const [query, setQuery] = useState('')
  const [quickView, setQuickView] = useState(null)
  const [filtersOpen, setFiltersOpen] = useState(false)

  const filtered = useMemo(() => {
    let list = products
    if (activeCategory !== 'all') list = list.filter((p) => p.category === activeCategory)
    if (query.trim()) list = list.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()))

    const sorted = [...list]
    if (sort === 'price-asc') sorted.sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') sorted.sort((a, b) => b.price - a.price)
    if (sort === 'rating') sorted.sort((a, b) => b.rating - a.rating)
    return sorted
  }, [activeCategory, sort, query])

  return (
    <div className="pt-28">
      {/* Page hero */}
      <section className="mx-auto max-w-7xl px-5 pb-10 md:px-8">
        <Reveal>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-lime)]">Shop</p>
          <h1 className="font-display text-4xl font-black md:text-5xl">All Products</h1>
          <p className="mt-3 max-w-lg text-[var(--color-muted)]">
            Every formula built for performance, strength and recovery. Filter by category or search for what you need.
          </p>
        </Reveal>
      </section>

      <div className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        {/* Search + sort bar */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 rounded-full border border-[var(--color-line)] bg-[var(--color-panel)] px-4 py-2.5 sm:w-72">
            <Search size={16} className="text-[var(--color-muted)]" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-[var(--color-muted)]"
            />
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setFiltersOpen((v) => !v)}
              className="flex items-center gap-2 rounded-full border border-[var(--color-line)] px-4 py-2.5 text-sm sm:hidden"
            >
              <SlidersHorizontal size={15} /> Filters
            </button>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="rounded-full border border-[var(--color-line)] bg-[var(--color-panel)] px-4 py-2.5 text-sm outline-none"
            >
              {sortOptions.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Category chips */}
        <div className={`mb-8 flex flex-wrap gap-2 ${filtersOpen ? '' : 'hidden sm:flex'}`}>
          <button
            onClick={() => setActiveCategory('all')}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
              activeCategory === 'all' ? 'border-[var(--color-lime)] bg-[var(--color-lime)] text-black' : 'border-[var(--color-line)] hover:border-[var(--color-lime)]'
            }`}
          >
            All
          </button>
          {categories.map((c) => (
            <button
              key={c.slug}
              onClick={() => setActiveCategory(c.slug)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                activeCategory === c.slug ? 'border-[var(--color-lime)] bg-[var(--color-lime)] text-black' : 'border-[var(--color-line)] hover:border-[var(--color-lime)]'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>

        <p className="mb-6 text-sm text-[var(--color-muted)]">{filtered.length} products</p>

        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--color-line)] py-24 text-center">
            <X size={28} className="mb-3 text-[var(--color-muted)]" />
            <p className="text-[var(--color-muted)]">No products match your search.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
            {filtered.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 4) * 60}>
                <ProductCard product={p} onQuickView={setQuickView} />
              </Reveal>
            ))}
          </div>
        )}
      </div>

      <QuickViewModal product={quickView} onClose={() => setQuickView(null)} />
    </div>
  )
}
