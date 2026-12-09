import { Link } from 'react-router-dom'
import { Heart, ArrowRight } from 'lucide-react'
import Reveal from '../components/Reveal'
import ProductCard from '../components/ProductCard'
import { useStore } from '../context/StoreContext'

export default function Wishlist() {
  const { wishlistProducts } = useStore()

  return (
    <div className="min-h-[70vh] pt-28">
      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <Reveal>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-lime)]">Wishlist</p>
          <h1 className="font-display text-4xl font-black md:text-5xl">Saved For Later</h1>
        </Reveal>

        {wishlistProducts.length === 0 ? (
          <Reveal delay={100} className="mt-16 flex flex-col items-center rounded-2xl border border-dashed border-[var(--color-line)] py-24 text-center">
            <Heart size={32} className="mb-4 text-[var(--color-muted)]" />
            <p className="text-[var(--color-muted)]">Nothing saved yet.</p>
            <Link to="/shop" className="magnetic-btn mt-6 flex items-center gap-2 rounded-full bg-[var(--color-lime)] px-6 py-3 text-sm font-semibold text-black">
              Shop Now <ArrowRight size={15} />
            </Link>
          </Reveal>
        ) : (
          <div className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-4">
            {wishlistProducts.map((p, i) => (
              <Reveal key={p.slug} delay={i * 80}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
