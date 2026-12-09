import { Link } from 'react-router-dom'
import { Heart, Eye, ShoppingBag } from 'lucide-react'
import StarRating from './StarRating'
import { useStore } from '../context/StoreContext'

export default function ProductCard({ product, onQuickView }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore()
  const wished = isWishlisted(product.slug)

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-[var(--color-line)] bg-[var(--color-panel)] transition-all duration-500 hover:border-[var(--color-lime)]/40 hover:-translate-y-1">
      <div className="relative aspect-square overflow-hidden bg-gradient-to-b from-[#181818] to-[#0d0d0d]">
        <Link to={`/product/${product.slug}`}>
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-contain p-6 transition-transform duration-700 ease-out group-hover:scale-110"
          />
        </Link>

        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-[var(--color-lime)] px-3 py-1 text-[11px] font-semibold text-black">
            {product.badge}
          </span>
        )}

        <button
          onClick={() => toggleWishlist(product.slug)}
          aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-line)] bg-black/50 backdrop-blur transition-colors ${wished ? 'text-[var(--color-lime)]' : 'text-white hover:text-[var(--color-lime)]'}`}
        >
          <Heart size={16} className={wished ? 'fill-current' : ''} />
        </button>

        <div className="absolute inset-x-3 bottom-3 flex translate-y-3 gap-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          {onQuickView && (
            <button
              onClick={() => onQuickView(product)}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-black/70 py-2 text-xs font-medium text-white backdrop-blur transition-colors hover:bg-black"
            >
              <Eye size={14} /> Quick View
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="text-xs uppercase tracking-wide text-[var(--color-muted)]">{product.subtitle}</p>
        <Link to={`/product/${product.slug}`} className="font-display text-lg font-bold leading-tight hover:text-[var(--color-lime)] transition-colors">
          {product.name}
        </Link>
        <StarRating rating={product.rating} reviewCount={product.reviewCount} />
        <div className="mt-1 flex items-baseline gap-2">
          <span className="font-display text-lg font-bold">${product.price.toFixed(2)}</span>
          {product.oldPrice && (
            <span className="text-sm text-[var(--color-muted)] line-through">${product.oldPrice.toFixed(2)}</span>
          )}
        </div>
        <button
          onClick={() => addToCart(product)}
          className="magnetic-btn mt-2 flex items-center justify-center gap-2 rounded-full border border-[var(--color-lime)] py-2.5 text-sm font-semibold text-[var(--color-lime)] hover:bg-[var(--color-lime)] hover:text-black"
        >
          <ShoppingBag size={15} /> Add to Cart
        </button>
      </div>
    </div>
  )
}
