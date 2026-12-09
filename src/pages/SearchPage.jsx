import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import Reveal from '../components/Reveal'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'

export default function SearchPage() {
  const [query, setQuery] = useState('')

  const results = useMemo(() => {
    if (!query.trim()) return []
    return products.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()))
  }, [query])

  return (
    <div className="min-h-[70vh] pt-28">
      <section className="mx-auto max-w-4xl px-5 pb-10 md:px-8">
        <Reveal>
          <h1 className="font-display text-4xl font-black md:text-5xl">Search</h1>
          <div className="mt-6 flex items-center gap-3 rounded-full border border-[var(--color-line)] bg-[var(--color-panel)] px-5 py-3.5">
            <Search size={18} className="text-[var(--color-muted)]" />
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full bg-transparent outline-none placeholder:text-[var(--color-muted)]"
            />
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        {query.trim() && results.length === 0 && (
          <p className="py-16 text-center text-[var(--color-muted)]">No results for "{query}"</p>
        )}
        <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
          {results.map((p, i) => (
            <Reveal key={p.slug} delay={i * 60}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  )
}
