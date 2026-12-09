import Reveal from '../components/Reveal'
import CategoryCard from '../components/CategoryCard'
import { categories } from '../data/products'

export default function Categories() {
  return (
    <div className="pt-28">
      <section className="mx-auto max-w-7xl px-5 pb-14 md:px-8">
        <Reveal>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-lime)]">Categories</p>
          <h1 className="font-display text-4xl font-black md:text-5xl">Shop by Category</h1>
          <p className="mt-3 max-w-lg text-[var(--color-muted)]">
            Five focused formulas. Find the one built for what you're training for.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c, i) => (
            <Reveal key={c.slug} delay={i * 90} className={i === 0 ? 'sm:col-span-2 lg:col-span-2' : ''}>
              <CategoryCard category={c} large />
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  )
}
