import { useEffect, useState } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { Heart, Minus, Plus, ShoppingBag, Zap, Truck, ShieldCheck } from 'lucide-react'
import Reveal from '../components/Reveal'
import StarRating from '../components/StarRating'
import ProductCard from '../components/ProductCard'
import { getProductBySlug, products } from '../data/products'
import { testimonials } from '../data/content'
import { useStore } from '../context/StoreContext'

const tabs = ['Description', 'Benefits', 'Ingredients', 'Nutrition']

export default function ProductDetail() {
  const { slug } = useParams()
  const product = getProductBySlug(slug)
  const { addToCart, toggleWishlist, isWishlisted } = useStore()

  const [flavor, setFlavor] = useState(product?.flavors?.[0])
  const [size, setSize] = useState(product?.sizes?.[0])
  const [qty, setQty] = useState(1)
  const [activeTab, setActiveTab] = useState('Description')

  useEffect(() => {
    setFlavor(product?.flavors?.[0])
    setSize(product?.sizes?.[0])
    setQty(1)
    window.scrollTo(0, 0)
  }, [slug])

  if (!product) return <Navigate to="/shop" replace />

  const wished = isWishlisted(product.slug)
  const related = products.filter((p) => p.slug !== product.slug && p.category === product.category)
  const relatedFallback = related.length ? related : products.filter((p) => p.slug !== product.slug).slice(0, 4)

  return (
    <div className="pt-28">
      <section className="mx-auto max-w-7xl px-5 pb-20 md:px-8">
        <div className="mb-6 text-xs text-[var(--color-muted)]">
          <Link to="/shop" className="hover:text-[var(--color-lime)]">Shop</Link>
          <span className="mx-2">/</span>
          <Link to={`/category/${product.category}`} className="hover:text-[var(--color-lime)]">{product.subtitle}</Link>
          <span className="mx-2">/</span>
          <span className="text-[var(--color-bone)]">{product.name}</span>
        </div>

        <div className="grid gap-12 md:grid-cols-2">
          {/* Gallery */}
          <Reveal scale>
            <div className="sticky top-28 flex aspect-square items-center justify-center rounded-2xl border border-[var(--color-line)] bg-gradient-to-b from-[#181818] to-[#0d0d0d]">
              <img
                key={product.slug}
                src={product.image}
                alt={product.name}
                className="h-full w-full object-contain p-10 transition-all duration-700 ease-out"
                style={{ animation: 'fadeScale 0.6s ease-out' }}
              />
            </div>
          </Reveal>

          {/* Purchase panel */}
          <Reveal delay={100}>
            {product.badge && (
              <span className="mb-3 inline-block rounded-full bg-[var(--color-lime)] px-3 py-1 text-[11px] font-semibold text-black">
                {product.badge}
              </span>
            )}
            <p className="text-xs uppercase tracking-wide text-[var(--color-muted)]">{product.subtitle}</p>
            <h1 className="mt-1 font-display text-3xl font-black md:text-4xl">{product.name}</h1>
            <div className="mt-3"><StarRating rating={product.rating} reviewCount={product.reviewCount} showValue /></div>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="font-display text-2xl font-bold">${product.price.toFixed(2)}</span>
              {product.oldPrice && <span className="text-[var(--color-muted)] line-through">${product.oldPrice.toFixed(2)}</span>}
            </div>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-[var(--color-muted)]">{product.description}</p>

            {/* Flavor selector */}
            {product.flavors?.length > 0 && (
              <div className="mt-6">
                <p className="mb-2 text-sm font-medium">Flavor: <span className="text-[var(--color-muted)]">{flavor}</span></p>
                <div className="flex flex-wrap gap-2">
                  {product.flavors.map((f) => (
                    <button
                      key={f}
                      onClick={() => setFlavor(f)}
                      className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                        flavor === f ? 'border-[var(--color-lime)] bg-[var(--color-lime)] text-black' : 'border-[var(--color-line)] hover:border-[var(--color-lime)]'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size selector */}
            {product.sizes?.length > 0 && (
              <div className="mt-5">
                <p className="mb-2 text-sm font-medium">Size: <span className="text-[var(--color-muted)]">{size}</span></p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSize(s)}
                      className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                        size === s ? 'border-[var(--color-lime)] bg-[var(--color-lime)] text-black' : 'border-[var(--color-line)] hover:border-[var(--color-lime)]'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity + actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-3 rounded-full border border-[var(--color-line)] px-3 py-2.5">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="hover:text-[var(--color-lime)]"><Minus size={14} /></button>
                <span className="w-5 text-center text-sm">{qty}</span>
                <button onClick={() => setQty((q) => q + 1)} className="hover:text-[var(--color-lime)]"><Plus size={14} /></button>
              </div>

              <button
                onClick={() => addToCart(product, { flavor, size, qty })}
                className="magnetic-btn flex flex-1 items-center justify-center gap-2 rounded-full border border-[var(--color-lime)] px-6 py-3 text-sm font-semibold text-[var(--color-lime)] hover:bg-[var(--color-lime)] hover:text-black"
              >
                <ShoppingBag size={16} /> Add to Cart
              </button>

              <button
                onClick={() => toggleWishlist(product.slug)}
                aria-label="Toggle wishlist"
                className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full border transition-colors ${wished ? 'border-[var(--color-lime)] text-[var(--color-lime)]' : 'border-[var(--color-line)] hover:border-[var(--color-lime)]'}`}
              >
                <Heart size={17} className={wished ? 'fill-current' : ''} />
              </button>
            </div>

            <button
              onClick={() => addToCart(product, { flavor, size, qty })}
              className="magnetic-btn mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-[var(--color-lime)] px-6 py-3.5 text-sm font-semibold text-black hover:lime-glow"
            >
              <Zap size={16} /> Buy Now
            </button>

            <div className="mt-6 flex flex-col gap-2 border-t border-[var(--color-line)] pt-5 text-xs text-[var(--color-muted)]">
              <div className="flex items-center gap-2"><Truck size={14} className="text-[var(--color-lime)]" /> Free shipping on orders over $75</div>
              <div className="flex items-center gap-2"><ShieldCheck size={14} className="text-[var(--color-lime)]" /> Third-party tested for purity</div>
            </div>
          </Reveal>
        </div>

        {/* Tabs */}
        <div className="mt-20">
          <div className="flex flex-wrap gap-2 border-b border-[var(--color-line)]">
            {tabs.map((t) => (
              <button
                key={t}
                onClick={() => setActiveTab(t)}
                className={`relative px-4 py-3 text-sm font-medium transition-colors ${activeTab === t ? 'text-[var(--color-lime)]' : 'text-[var(--color-muted)] hover:text-[var(--color-bone)]'}`}
              >
                {t}
                {activeTab === t && <span className="absolute inset-x-0 -bottom-px h-0.5 bg-[var(--color-lime)]" />}
              </button>
            ))}
          </div>
          <div className="max-w-2xl py-8 text-sm leading-relaxed text-[var(--color-muted)]">
            {activeTab === 'Description' && <p>{product.description}</p>}
            {activeTab === 'Benefits' && (
              <ul className="space-y-2">
                {product.benefits.map((b) => (
                  <li key={b} className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-[var(--color-lime)]" />{b}</li>
                ))}
              </ul>
            )}
            {activeTab === 'Ingredients' && <p>{product.ingredients}</p>}
            {activeTab === 'Nutrition' && (
              <div className="divide-y divide-[var(--color-line)] rounded-xl border border-[var(--color-line)]">
                {product.nutrition.map((n) => (
                  <div key={n.label} className="flex items-center justify-between px-4 py-3">
                    <span>{n.label}</span>
                    <span className="font-semibold text-[var(--color-bone)]">{n.value}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Reviews */}
        <div className="mt-10">
          <h2 className="font-display text-2xl font-extrabold">Reviews</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <div key={t.name} className="rounded-2xl border border-[var(--color-line)] p-6">
                <StarRating rating={t.rating} />
                <p className="mt-3 text-sm text-[var(--color-bone)]/90">"{t.quote}"</p>
                <p className="mt-3 text-sm font-semibold">{t.name}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Related products */}
        <div className="mt-20">
          <h2 className="mb-8 font-display text-2xl font-extrabold">Related Products</h2>
          <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
            {relatedFallback.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        </div>
      </section>
    </div>
  )
}
