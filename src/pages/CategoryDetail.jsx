import { useMemo, useState } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Reveal from '../components/Reveal'
import ProductCard from '../components/ProductCard'
import QuickViewModal from '../components/QuickViewModal'
import { getCategoryBySlug, getProductsByCategory, products } from '../data/products'

const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
]

export default function CategoryDetail() {
  const { slug } = useParams()
  const category = getCategoryBySlug(slug)
  const [sort, setSort] = useState('featured')
  const [quickView, setQuickView] = useState(null)

  const categoryProducts = useMemo(() => {
    const list = [...getProductsByCategory(slug)]
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') list.sort((a, b) => b.price - a.price)
    return list
  }, [slug, sort])

  const related = products.filter((p) => p.category !== slug).slice(0, 4)

  if (!category) return <Navigate to="/categories" replace />

  return (
    <div className="pt-28">
      {/* Category hero */}
      <section className="relative overflow-hidden border-b border-[var(--color-line)]">
        <img src={category.image} alt={category.name} className="absolute inset-0 h-full w-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-ink)] via-[var(--color-ink)]/70 to-[var(--color-ink)]/40" />
        <div className="relative mx-auto max-w-7xl px-5 py-20 md:px-8">
          <Reveal>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-lime)]">{category.tagline}</p>
            <h1 className="font-display text-4xl font-black md:text-5xl">{category.name}</h1>
            <p className="mt-4 max-w-xl text-[var(--color-muted)]">{category.description}</p>
          </Reveal>
        </div>
      </section>

      {/* Products */}
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        <div className="mb-8 flex items-center justify-between">
          <p className="text-sm text-[var(--color-muted)]">{categoryProducts.length} products</p>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-full border border-[var(--color-line)] bg-[var(--color-panel)] px-4 py-2.5 text-sm outline-none"
          >
            {sortOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>

        {categoryProducts.length === 0 ? (
          <p className="py-16 text-center text-[var(--color-muted)]">More {category.name.toLowerCase()} products coming soon.</p>
        ) : (
          <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
            {categoryProducts.map((p, i) => (
              <Reveal key={p.slug} delay={i * 80}>
                <ProductCard product={p} onQuickView={setQuickView} />
              </Reveal>
            ))}
          </div>
        )}
      </section>

      {/* Benefits */}
      <section className="border-y border-[var(--color-line)] bg-[var(--color-panel)] px-5 py-16 md:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal>
            <h2 className="font-display text-2xl font-extrabold">Why {category.name}?</h2>
            <p className="mt-3 text-[var(--color-muted)]">{category.description}</p>
          </Reveal>
        </div>
      </section>

      {/* Related products */}
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="font-display text-2xl font-extrabold">You May Also Like</h2>
          <Link to="/shop" className="hidden items-center gap-1 text-sm font-semibold text-[var(--color-lime)] sm:flex">
            Shop All <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
          {related.map((p, i) => (
            <Reveal key={p.slug} delay={i * 80}>
              <ProductCard product={p} onQuickView={setQuickView} />
            </Reveal>
          ))}
        </div>
      </section>

      <QuickViewModal product={quickView} onClose={() => setQuickView(null)} />
    </div>
  )
}
