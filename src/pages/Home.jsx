import { Link } from 'react-router-dom'
import { ArrowRight, ShieldCheck, Zap, Eye, Target } from 'lucide-react'
import { InstagramIcon } from '../components/SocialIcons'
import Reveal from '../components/Reveal'
import ProductCard from '../components/ProductCard'
import CategoryCard from '../components/CategoryCard'
import GoalCard from '../components/GoalCard'
import StarRating from '../components/StarRating'
import { categories, products, goals } from '../data/products'
import { lifestyleImages, socialImages, testimonials } from '../data/content'
import heroVideo from '../assets/video/hero.mp4'
import wheyImg from '../assets/products/whey-protein.png'

const bestSellers = products.slice(0, 4)
const featured = products[0]

const pillars = [
  { icon: ShieldCheck, title: 'Quality', text: 'Premium ingredients and uncompromising standards.' },
  { icon: Zap, title: 'Performance', text: 'Formulated to support serious training.' },
  { icon: Eye, title: 'Transparency', text: 'Clear ingredients and honest formulas.' },
  { icon: Target, title: 'Results', text: 'Built around performance goals.' },
]

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative flex min-h-screen items-center overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover opacity-50"
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/20 to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-20 md:px-8">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-lime)]">Portein Home</p>
          <h1 className="font-display text-5xl font-black leading-[0.95] md:text-7xl">
            PERFORMANCE
            <br />
            STARTS <span className="text-[var(--color-lime)]">HERE.</span>
          </h1>
          <p className="mt-6 max-w-md text-[var(--color-bone)]/80">
            Premium sports nutrition engineered for performance, strength and results.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/shop"
              className="magnetic-btn flex items-center gap-2 rounded-full bg-[var(--color-lime)] px-7 py-3.5 text-sm font-semibold text-black hover:lime-glow"
            >
              Shop Now <ArrowRight size={16} />
            </Link>
            <Link
              to="/categories"
              className="magnetic-btn flex items-center gap-2 rounded-full border border-white/30 px-7 py-3.5 text-sm font-semibold hover:border-[var(--color-lime)] hover:text-[var(--color-lime)]"
            >
              Explore Products
            </Link>
          </div>
        </div>

        <div className="absolute bottom-8 left-5 z-10 flex items-center gap-2 text-xs text-[var(--color-muted)] md:left-8">
          <span className="h-8 w-px animate-pulse bg-[var(--color-lime)]" /> Scroll
        </div>
      </section>

      {/* Brand statement */}
      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <Reveal>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-lime)]">Portein Home</p>
            <h2 className="font-display text-3xl font-extrabold leading-tight md:text-4xl">
              Not just supplements.
              <br />
              <span className="text-[var(--color-lime)]">Built for performance.</span>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="text-[var(--color-muted)]">
              Premium nutrition, built with purpose. Because your goals deserve more than ordinary — every formula
              is dosed for a reason, tested for purity, and built to hold up under real training.
            </p>
            <Link to="/about" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-lime)]">
              Learn More <ArrowRight size={14} />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4">
          {categories.slice(0, 4).map((c, i) => (
            <Reveal key={c.slug} delay={i * 80}>
              <CategoryCard category={c} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Best sellers */}
      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-muted)]">Best Sellers</p>
            <h2 className="font-display text-3xl font-extrabold">Top Products</h2>
          </div>
          <Link to="/shop" className="hidden items-center gap-1 text-sm font-semibold text-[var(--color-lime)] sm:flex">
            View All <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
          {bestSellers.map((p, i) => (
            <Reveal key={p.slug} delay={i * 80}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
        <Link to="/shop" className="mt-8 flex items-center justify-center gap-1 text-sm font-semibold text-[var(--color-lime)] sm:hidden">
          View All Products <ArrowRight size={14} />
        </Link>
      </section>

      {/* Featured product */}
      <section className="relative overflow-hidden border-y border-[var(--color-line)] bg-[var(--color-panel)]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 md:grid-cols-2 md:px-8">
          <Reveal scale>
            <div className="relative flex aspect-square items-center justify-center">
              <div className="absolute h-64 w-64 rounded-full bg-[var(--color-lime)]/10 blur-3xl" />
              <img src={wheyImg} alt="Whey Protein Isolate" className="relative z-10 max-h-[420px] object-contain" />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-lime)]">Featured Product</p>
            <h2 className="font-display text-3xl font-extrabold md:text-4xl">Whey Protein Isolate</h2>
            <p className="mt-4 max-w-md text-[var(--color-muted)]">
              Premium whey protein isolate, designed for maximum absorption and faster recovery. Pure nutrition, real results.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-5">
              {['High Protein', 'Premium Formula', 'Fast Recovery', 'Great Taste'].map((f) => (
                <div key={f} className="flex items-center gap-2 text-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-lime)]" /> {f}
                </div>
              ))}
            </div>
            <Link
              to="/product/whey-protein"
              className="magnetic-btn mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--color-lime)] px-7 py-3.5 text-sm font-semibold text-black"
            >
              Discover Product <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Why portein home */}
      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8">
        <Reveal>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-muted)]">Why Portein Home</p>
        </Reveal>
        <div className="mt-8 grid grid-cols-2 gap-8 md:grid-cols-4">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 90}>
              <p.icon size={24} className="text-[var(--color-lime)]" />
              <h3 className="mt-4 font-display font-bold">{p.title}</h3>
              <p className="mt-1 text-sm text-[var(--color-muted)]">{p.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Lifestyle preview */}
      <section className="relative overflow-hidden">
        <div className="grid grid-cols-2 md:grid-cols-4">
          {lifestyleImages.map((img, i) => (
            <div key={i} className="relative aspect-[3/4] overflow-hidden">
              <img src={img} alt="Training lifestyle" className="h-full w-full object-cover" />
            </div>
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/40" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center">
          <Reveal>
            <h2 className="font-display text-3xl font-extrabold leading-tight md:text-5xl">
              TRAIN HARD.
              <br />
              RECOVER SMART.
              <br />
              <span className="text-[var(--color-lime)]">PERFORM BETTER.</span>
            </h2>
            <Link to="/goals" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-lime)]">
              Explore Lifestyle <ArrowRight size={14} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Shop by goal preview */}
      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="font-display text-3xl font-extrabold">Shop By Goal</h2>
          <Link to="/goals" className="hidden items-center gap-1 text-sm font-semibold text-[var(--color-lime)] sm:flex">
            View All <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {goals.map((g, i) => (
            <Reveal key={g.slug} delay={i * 80}>
              <GoalCard goal={g} image={lifestyleImages[i % lifestyleImages.length]} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-y border-[var(--color-line)] bg-[var(--color-panel)] px-5 py-20 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex items-end justify-between">
            <h2 className="font-display text-3xl font-extrabold">
              Real People.
              <br /> Real Results.
            </h2>
            <Link to="#" className="hidden items-center gap-1 text-sm font-semibold text-[var(--color-lime)] sm:flex">
              View All Reviews <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 90} className="rounded-2xl border border-[var(--color-line)] p-6">
                <StarRating rating={t.rating} />
                <p className="mt-4 text-sm leading-relaxed text-[var(--color-bone)]/90">"{t.quote}"</p>
                <p className="mt-4 text-sm font-semibold">{t.name}</p>
                <p className="text-xs text-[var(--color-muted)]">{t.role}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Social preview */}
      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="font-display text-3xl font-extrabold">Follow The Grind.</h2>
            <p className="mt-1 flex items-center gap-1 text-sm text-[var(--color-muted)]">
              <InstagramIcon size={14} /> @porteinhome
            </p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3 md:gap-4">
          {[...socialImages, ...lifestyleImages].slice(0, 6).map((img, i) => (
            <Reveal key={i} delay={i * 60} className="group aspect-square overflow-hidden rounded-xl">
              <img src={img} alt="Social" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden border-t border-[var(--color-line)]">
        <img src={lifestyleImages[1]} alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/80" />
        <div className="relative mx-auto max-w-7xl px-5 py-28 text-center md:px-8">
          <Reveal>
            <h2 className="font-display text-3xl font-extrabold md:text-5xl">READY TO LEVEL UP?</h2>
            <p className="mt-3 text-[var(--color-muted)]">Your next level starts here.</p>
            <Link
              to="/shop"
              className="magnetic-btn mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--color-lime)] px-8 py-4 text-sm font-semibold text-black hover:lime-glow"
            >
              Shop Now <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
