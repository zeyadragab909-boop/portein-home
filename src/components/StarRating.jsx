import { Star } from 'lucide-react'

export default function StarRating({ rating = 5, size = 14, showValue = false, reviewCount }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={size}
            className={i < Math.round(rating) ? 'fill-[var(--color-lime)] text-[var(--color-lime)]' : 'fill-none text-[var(--color-line)]'}
          />
        ))}
      </div>
      {showValue && <span className="text-xs text-[var(--color-muted)]">{rating}</span>}
      {reviewCount != null && <span className="text-xs text-[var(--color-muted)]">({reviewCount})</span>}
    </div>
  )
}
