import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Reveal from '../components/Reveal'
import ProductCard from '../components/ProductCard'
import { goals, getProductBySlug } from '../data/products'
import { lifestyleImages } from '../data/content'

export default function Goals() {
  return (
    <div className="pt-28">
      <section className="mx-auto max-w-7xl px-5 pb-16 md:px-8">
        <Reveal>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-lime)]">Shop By Goal</p>
          <h1 className="font-display text-4xl font-black md:text-5xl">What Are You Training For?</h1>
          <p className="mt-3 max-w-lg text-[var(--color-muted)]">
            Every athlete has a different target. Pick yours and we'll point you to the right stack.
          </p>
        </Reveal>
      </section>

      {goals.map((goal, i) => {
        const image = lifestyleImages[i % lifestyleImages.length]
        const recommended = goal.recommended.map(getProductBySlug).filter(Boolean)
        return (
          <section key={goal.slug} id={goal.slug} className="border-t border-[var(--color-line)]">
            <div className="grid gap-0 md:grid-cols-2">
              <Reveal scale className={`relative aspect-[4/3] overflow-hidden md:aspect-auto md:h-full ${i % 2 === 1 ? 'md:order-2' : ''}`}>
                <img src={image} alt={goal.name} className="h-full w-full object-cover" />
              </Reveal>
              <div className="flex flex-col justify-center px-5 py-14 md:px-16">
                <Reveal>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-lime)]">{goal.tagline}</p>
                  <h2 className="font-display text-3xl font-extrabold">{goal.name}</h2>
                  <p className="mt-4 max-w-md text-[var(--color-muted)]">{goal.description}</p>

                  <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
                    {recommended.slice(0, 3).map((p) => (
                      <ProductCard key={p.slug} product={p} />
                    ))}
                  </div>

                  <Link to="/shop" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-lime)]">
                    Shop All <ArrowRight size={14} />
                  </Link>
                </Reveal>
              </div>
            </div>
          </section>
        )
      })}
    </div>
  )
}
