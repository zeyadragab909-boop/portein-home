import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, ArrowRight, Check } from 'lucide-react'
import { InstagramIcon, FacebookIcon } from '../components/SocialIcons'
import Reveal from '../components/Reveal'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div className="pt-28">
      <section className="mx-auto max-w-7xl px-5 pb-16 md:px-8">
        <Reveal>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-lime)]">Contact</p>
          <h1 className="font-display text-4xl font-black md:text-5xl">Let's Talk.</h1>
          <p className="mt-3 max-w-lg text-[var(--color-muted)]">
            Questions about an order, a product, or a partnership? Reach out — we usually reply within one business day.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <div className="grid gap-12 md:grid-cols-5">
          <Reveal className="md:col-span-2">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border border-[var(--color-line)] text-[var(--color-lime)]"><Mail size={17} /></span>
                <div>
                  <p className="text-sm font-semibold">Email</p>
                  <p className="text-sm text-[var(--color-muted)]">support@porteinhome.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border border-[var(--color-line)] text-[var(--color-lime)]"><Phone size={17} /></span>
                <div>
                  <p className="text-sm font-semibold">Phone</p>
                  <p className="text-sm text-[var(--color-muted)]">+20 100 000 0000</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border border-[var(--color-line)] text-[var(--color-lime)]"><MapPin size={17} /></span>
                <div>
                  <p className="text-sm font-semibold">Based in</p>
                  <p className="text-sm text-[var(--color-muted)]">Egypt</p>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <a href="#" className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-line)] hover:border-[var(--color-lime)] hover:text-[var(--color-lime)]"><InstagramIcon size={16} /></a>
                <a href="#" className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-line)] hover:border-[var(--color-lime)] hover:text-[var(--color-lime)]"><FacebookIcon size={16} /></a>
              </div>

              <Link to="/faq" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-lime)]">
                Check our FAQ first <ArrowRight size={14} />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={100} className="md:col-span-3">
            {sent ? (
              <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-[var(--color-line)] bg-[var(--color-panel)] py-16 text-center">
                <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-lime)] text-black"><Check size={22} /></span>
                <h3 className="font-display text-xl font-bold">Message sent.</h3>
                <p className="mt-2 max-w-xs text-sm text-[var(--color-muted)]">We'll get back to you within one business day.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium">Name</label>
                    <input
                      required name="name" value={form.name} onChange={handleChange}
                      className="w-full rounded-xl border border-[var(--color-line)] bg-[var(--color-panel)] px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--color-lime)]"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium">Email</label>
                    <input
                      required type="email" name="email" value={form.email} onChange={handleChange}
                      className="w-full rounded-xl border border-[var(--color-line)] bg-[var(--color-panel)] px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--color-lime)]"
                      placeholder="you@example.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium">Phone (optional)</label>
                  <input
                    name="phone" value={form.phone} onChange={handleChange}
                    className="w-full rounded-xl border border-[var(--color-line)] bg-[var(--color-panel)] px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--color-lime)]"
                    placeholder="+20 1xx xxx xxxx"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium">Message</label>
                  <textarea
                    required rows={5} name="message" value={form.message} onChange={handleChange}
                    className="w-full rounded-xl border border-[var(--color-line)] bg-[var(--color-panel)] px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--color-lime)]"
                    placeholder="How can we help?"
                  />
                </div>
                <button className="magnetic-btn flex items-center gap-2 rounded-full bg-[var(--color-lime)] px-7 py-3.5 text-sm font-semibold text-black hover:lime-glow">
                  Send Message <ArrowRight size={16} />
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </section>
    </div>
  )
}
