import { ShieldCheck, Zap, Eye, Target } from 'lucide-react'
import Reveal from '../components/Reveal'
import { lifestyleImages } from '../data/content'

const values = [
  { icon: ShieldCheck, title: 'Quality', text: 'We source premium raw ingredients and hold every batch to uncompromising standards — no fillers, no shortcuts.' },
  { icon: Zap, title: 'Performance', text: 'Every formula is dosed to support serious training, not just to look good on a label.' },
  { icon: Eye, title: 'Transparency', text: 'Clear ingredients, honest formulas, and full labels — you always know what you\'re putting in.' },
  { icon: Target, title: 'Results', text: 'We build around real performance goals, because your training deserves more than ordinary.' },
]

export default function About() {
  return (
    <div>
      {/* Brand hero */}
      <section className="relative flex min-h-[70vh] items-center overflow-hidden pt-20">
        <img src={lifestyleImages[2]} alt="Portein Home athlete training" className="absolute inset-0 h-full w-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-ink)] via-[var(--color-ink)]/60 to-[var(--color-ink)]/30" />
        <div className="relative mx-auto max-w-4xl px-5 text-center md:px-8">
          <Reveal>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-lime)]">Our Story</p>
            <h1 className="font-display text-4xl font-black leading-tight md:text-6xl">
              Built by lifters,
              <br /> for lifters who don't settle.
            </h1>
          </Reveal>
        </div>
      </section>

      {/* Story */}
      <section className="mx-auto max-w-3xl px-5 py-24 md:px-8">
        <Reveal>
          <p className="text-lg leading-relaxed text-[var(--color-bone)]/90">
            Portein Home started with a simple frustration: most supplements on the market were either
            underdosed, over-marketed, or both. We wanted something different — formulas built on real
            science, tested for purity, and honest about what's actually in the tub.
          </p>
        </Reveal>
        <Reveal delay={100} className="mt-8">
          <p className="text-lg leading-relaxed text-[var(--color-bone)]/90">
            Every product we make starts in the gym, not the boardroom. We test what we ship, we dose what
            works, and we cut what doesn't. That's the whole philosophy — performance starts here, and it
            never stops being about the work you put in.
          </p>
        </Reveal>
      </section>

      {/* Mission */}
      <section className="relative overflow-hidden border-y border-[var(--color-line)]">
        <img src={lifestyleImages[0]} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-[var(--color-ink)]/80" />
        <div className="relative mx-auto max-w-3xl px-5 py-24 text-center md:px-8">
          <Reveal>
            <h2 className="font-display text-3xl font-extrabold md:text-4xl">
              Our mission is simple: <span className="text-[var(--color-lime)]">no ordinary results.</span>
            </h2>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8">
        <div className="grid gap-10 sm:grid-cols-2">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 100} className="border-l-2 border-[var(--color-line)] pl-6">
              <v.icon size={22} className="text-[var(--color-lime)]" />
              <h3 className="mt-4 font-display text-xl font-bold">{v.title}</h3>
              <p className="mt-2 text-[var(--color-muted)]">{v.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Closing */}
      <section className="border-t border-[var(--color-line)] px-5 py-24 text-center md:px-8">
        <Reveal>
          <h2 className="font-display text-3xl font-extrabold md:text-4xl">Fuel your next level.</h2>
        </Reveal>
      </section>
    </div>
  )
}
