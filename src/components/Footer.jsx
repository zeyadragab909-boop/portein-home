import { Link } from 'react-router-dom'
import { useState } from 'react'
import { InstagramIcon, FacebookIcon, TikTokIcon } from './SocialIcons'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  return (
    <footer className="border-t border-[var(--color-line)] bg-[#08080a] px-5 pt-16 pb-8 md:px-8">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-10 md:grid-cols-5">
        <div className="col-span-2">
          <Link to="/" className="font-display text-lg font-black tracking-tight">
            PORTEIN
            <span className="block -mt-1 text-[10px] font-semibold tracking-[0.3em] text-[var(--color-lime)]">HOME</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm text-[var(--color-muted)]">
            Premium sports nutrition engineered for performance, strength and results.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold">Shop</h4>
          <ul className="mt-4 space-y-2 text-sm text-[var(--color-muted)]">
            <li><Link to="/shop" className="hover:text-[var(--color-lime)]">All Products</Link></li>
            <li><Link to="/categories" className="hover:text-[var(--color-lime)]">Categories</Link></li>
            <li><Link to="/about" className="hover:text-[var(--color-lime)]">About</Link></li>
            <li><Link to="/contact" className="hover:text-[var(--color-lime)]">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold">Help</h4>
          <ul className="mt-4 space-y-2 text-sm text-[var(--color-muted)]">
            <li><Link to="/faq" className="hover:text-[var(--color-lime)]">FAQ</Link></li>
            <li><Link to="/cart" className="hover:text-[var(--color-lime)]">Cart</Link></li>
            <li><Link to="/wishlist" className="hover:text-[var(--color-lime)]">Wishlist</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold">Join the Community</h4>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              if (email) setSubscribed(true)
            }}
            className="mt-4 flex items-center overflow-hidden rounded-full border border-[var(--color-line)]"
          >
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              required
              placeholder="Your email"
              className="w-full bg-transparent px-4 py-2.5 text-sm outline-none placeholder:text-[var(--color-muted)]"
            />
            <button className="whitespace-nowrap bg-[var(--color-lime)] px-4 py-2.5 text-sm font-semibold text-black">
              {subscribed ? 'Done' : 'Subscribe'}
            </button>
          </form>
          <div className="mt-5 flex items-center gap-3">
            <a href="#" aria-label="Instagram" className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-line)] hover:border-[var(--color-lime)] hover:text-[var(--color-lime)]"><InstagramIcon size={16} /></a>
            <a href="#" aria-label="Facebook" className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-line)] hover:border-[var(--color-lime)] hover:text-[var(--color-lime)]"><FacebookIcon size={16} /></a>
            <a href="#" aria-label="TikTok" className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-line)] hover:border-[var(--color-lime)] hover:text-[var(--color-lime)]"><TikTokIcon size={16} /></a>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-14 flex max-w-7xl flex-col items-center justify-between gap-3 border-t border-[var(--color-line)] pt-6 text-xs text-[var(--color-muted)] sm:flex-row">
        <p>© 2026 Portein Home. All rights reserved.</p>
        <p>Fuel your next level.</p>
      </div>
    </footer>
  )
}
