import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { getProductsByCategory } from '../data/products'

export default function CategoryCard({ category, large = false }) {
  const count = getProductsByCategory(category.slug).length
  return (
    <Link
      to={`/category/${category.slug}`}
      className={`group relative block overflow-hidden rounded-2xl border border-[var(--color-line)] bg-[var(--color-panel)] ${large ? 'aspect-[4/5]' : 'aspect-square'}`}
    >
      <img
        src={category.image}
        alt={category.name}
        className="absolute inset-0 h-full w-full object-cover opacity-70 transition-all duration-700 ease-out group-hover:scale-110 group-hover:opacity-90"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
      <div className="relative flex h-full flex-col justify-end p-5">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-display text-xl font-extrabold">{category.name}</h3>
            <p className="text-sm text-[var(--color-lime)]">{category.tagline}</p>
          </div>
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-line)] bg-black/50 text-white transition-all duration-300 group-hover:bg-[var(--color-lime)] group-hover:text-black">
            <ArrowUpRight size={16} />
          </span>
        </div>
        {large && (
          <>
            <p className="mt-2 text-sm text-[var(--color-muted)]">{category.description}</p>
            <p className="mt-3 text-xs uppercase tracking-wide text-[var(--color-muted)]">{count} products</p>
          </>
        )}
      </div>
    </Link>
  )
}
