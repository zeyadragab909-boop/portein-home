import { Link } from 'react-router-dom'
import { Minus, Plus, Trash2, ArrowRight, ShoppingBag } from 'lucide-react'
import Reveal from '../components/Reveal'
import { useStore } from '../context/StoreContext'

export default function Cart() {
  const { cart, updateQty, removeFromCart, cartSubtotal } = useStore()
  const shipping = cartSubtotal > 75 || cartSubtotal === 0 ? 0 : 6.99
  const total = cartSubtotal + shipping

  return (
    <div className="min-h-[70vh] pt-28">
      <section className="mx-auto max-w-5xl px-5 pb-24 md:px-8">
        <Reveal>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-lime)]">Cart</p>
          <h1 className="font-display text-4xl font-black md:text-5xl">Your Cart</h1>
        </Reveal>

        {cart.length === 0 ? (
          <Reveal delay={100} className="mt-16 flex flex-col items-center rounded-2xl border border-dashed border-[var(--color-line)] py-24 text-center">
            <ShoppingBag size={32} className="mb-4 text-[var(--color-muted)]" />
            <p className="text-[var(--color-muted)]">Your cart is empty.</p>
            <Link to="/shop" className="magnetic-btn mt-6 flex items-center gap-2 rounded-full bg-[var(--color-lime)] px-6 py-3 text-sm font-semibold text-black">
              Shop Now <ArrowRight size={15} />
            </Link>
          </Reveal>
        ) : (
          <div className="mt-10 grid gap-10 lg:grid-cols-3">
            <Reveal delay={80} className="lg:col-span-2">
              <ul className="divide-y divide-[var(--color-line)] border-y border-[var(--color-line)]">
                {cart.map((item) => (
                  <li key={item.key} className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center">
                    <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-xl border border-[var(--color-line)] bg-[var(--color-panel)]">
                      <img src={item.image} alt={item.name} className="h-full w-full object-contain p-3" />
                    </div>
                    <div className="flex flex-1 flex-col gap-1">
                      <Link to={`/product/${item.slug}`} className="font-display font-bold hover:text-[var(--color-lime)]">{item.name}</Link>
                      <p className="text-sm text-[var(--color-muted)]">{item.flavor} · {item.size}</p>
                      <button onClick={() => removeFromCart(item.key)} className="mt-1 flex w-fit items-center gap-1 text-xs text-[var(--color-muted)] hover:text-red-400">
                        <Trash2 size={13} /> Remove
                      </button>
                    </div>
                    <div className="flex items-center gap-3 rounded-full border border-[var(--color-line)] px-3 py-2">
                      <button onClick={() => updateQty(item.key, item.qty - 1)} className="hover:text-[var(--color-lime)]"><Minus size={13} /></button>
                      <span className="w-5 text-center text-sm">{item.qty}</span>
                      <button onClick={() => updateQty(item.key, item.qty + 1)} className="hover:text-[var(--color-lime)]"><Plus size={13} /></button>
                    </div>
                    <span className="w-20 flex-shrink-0 text-right font-display font-bold">${(item.price * item.qty).toFixed(2)}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={140}>
              <div className="rounded-2xl border border-[var(--color-line)] bg-[var(--color-panel)] p-6">
                <h2 className="font-display text-lg font-bold">Order Summary</h2>
                <div className="mt-5 space-y-3 text-sm">
                  <div className="flex justify-between text-[var(--color-muted)]">
                    <span>Subtotal</span>
                    <span className="text-[var(--color-bone)]">${cartSubtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-[var(--color-muted)]">
                    <span>Shipping</span>
                    <span className="text-[var(--color-bone)]">{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                  </div>
                  {shipping > 0 && (
                    <p className="text-xs text-[var(--color-muted)]">Add ${(75 - cartSubtotal).toFixed(2)} more for free shipping.</p>
                  )}
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-[var(--color-line)] pt-5">
                  <span className="font-medium">Total</span>
                  <span className="font-display text-xl font-bold">${total.toFixed(2)}</span>
                </div>
                <button className="magnetic-btn mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[var(--color-lime)] py-3.5 text-sm font-semibold text-black hover:lime-glow">
                  Checkout <ArrowRight size={16} />
                </button>
                <Link to="/shop" className="mt-3 flex justify-center text-sm text-[var(--color-muted)] hover:text-[var(--color-lime)]">
                  Continue Shopping
                </Link>
              </div>
            </Reveal>
          </div>
        )}
      </section>
    </div>
  )
}
