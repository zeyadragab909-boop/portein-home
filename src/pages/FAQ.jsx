import { useState } from 'react'
import Reveal from '../components/Reveal'
import Accordion from '../components/Accordion'
import { faqData } from '../data/content'

export default function FAQ() {
  const [activeCategory, setActiveCategory] = useState(faqData[0].category)
  const active = faqData.find((c) => c.category === activeCategory)

  return (
    <div className="pt-28">
      <section className="mx-auto max-w-4xl px-5 pb-14 md:px-8">
        <Reveal>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-lime)]">FAQ</p>
          <h1 className="font-display text-4xl font-black md:text-5xl">Frequently Asked</h1>
        </Reveal>
      </section>

      <section className="mx-auto max-w-4xl px-5 pb-24 md:px-8">
        <div className="mb-8 flex flex-wrap gap-2">
          {faqData.map((c) => (
            <button
              key={c.category}
              onClick={() => setActiveCategory(c.category)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                activeCategory === c.category ? 'border-[var(--color-lime)] bg-[var(--color-lime)] text-black' : 'border-[var(--color-line)] hover:border-[var(--color-lime)]'
              }`}
            >
              {c.category}
            </button>
          ))}
        </div>

        <Reveal key={activeCategory}>
          <Accordion items={active.items} />
        </Reveal>
      </section>
    </div>
  )
}
