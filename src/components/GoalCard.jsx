import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

export default function GoalCard({ goal, image }) {
  return (
    <Link
      to={`/goals#${goal.slug}`}
      className="group relative block overflow-hidden rounded-2xl border border-[var(--color-line)]"
    >
      <div className="aspect-[3/4] overflow-hidden">
        <img
          src={image}
          alt={goal.name}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-5">
        <h3 className="font-display text-lg font-extrabold">{goal.name}</h3>
        <p className="text-sm text-[var(--color-lime)]">{goal.tagline}</p>
        <span className="mt-2 inline-flex items-center gap-1 text-xs text-[var(--color-muted)] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          Explore <ArrowUpRight size={12} />
        </span>
      </div>
    </Link>
  )
}
