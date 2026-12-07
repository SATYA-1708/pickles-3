'use client'

import { useEffect, useState, useTransition } from 'react'
import Image from 'next/image'
import { Menu, Search, Heart, ShoppingBag, X, Plus, Minus, Trash2, CheckCircle, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useCart } from '@/lib/cart-context'
import { createOrderAction } from '@/app/admin/actions'
import { AddressMapPicker } from '@/components/address-map-picker'
import type { DeliveryAddress } from '@/lib/address'

const emptyAddress: DeliveryAddress = {
  addressLine: '',
  city: '',
  state: '',
  pincode: '',
  latitude: null,
  longitude: null,
}

const links = [
  { label: 'Shop', href: '#best-sellers' },
  { label: 'Categories', href: '#categories' },
  { label: 'Our Story', href: '#story' },
  { label: 'How It’s Made', href: '#process' },
  { label: 'Reviews', href: '#reviews' },
]

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false) // Mobile nav drawer
  const { cart, cartCount, cartTotal, removeFromCart, updateQuantity, clearCart, cartOpen, setCartOpen } = useCart()

  // Checkout states
  const [isCheckout, setIsCheckout] = useState(false)
  const [customerName, setCustomerName] = useState('')
  const [customerEmail, setCustomerEmail] = useState('')
  const [customerPhone, setCustomerPhone] = useState('')
  const [deliveryAddress, setDeliveryAddress] = useState<DeliveryAddress>(emptyAddress)
  const [isSuccess, setIsSuccess] = useState(false)
  const [isPending, startTransition] = useTransition()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = (open || cartOpen) ? 'hidden' : ''
  }, [open, cartOpen])

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault()
    if (!deliveryAddress.latitude || !deliveryAddress.longitude) {
      alert('Please select your delivery location on the map.')
      return
    }
    startTransition(async () => {
      try {
        // Place order for each item in the cart
        for (const item of cart) {
          await createOrderAction({
            customerName,
            customerEmail,
            customerPhone,
            addressLine: deliveryAddress.addressLine,
            city: deliveryAddress.city,
            state: deliveryAddress.state,
            pincode: deliveryAddress.pincode,
            latitude: deliveryAddress.latitude,
            longitude: deliveryAddress.longitude,
            productName: item.name,
            weight: item.weight,
            quantity: item.quantity,
            totalPrice: item.price * item.quantity,
          })
        }
        setIsSuccess(true)
        clearCart()
      } catch (err) {
        alert('Failed to place order. Please try again.')
      }
    })
  }

  return (
    <>
      {/* Top Banner */}
      <div className="bg-secondary px-4 py-2 text-center text-[10px] font-medium tracking-[0.1em] uppercase text-secondary-foreground sm:text-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-2">
          <span>₹</span>
          <span>FREE SHIPPING on all orders above ₹999</span>
        </div>
      </div>

      <header
        className={cn(
          'sticky top-0 z-50 transition-all duration-500',
          scrolled ? 'glass-dark py-2 shadow-luxe border-b border-gold/10' : 'bg-navy py-4',
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
          {/* Left: Logo */}
          <div className="flex flex-1 items-center gap-4 lg:flex-none">
            <button
              onClick={() => setOpen(true)}
              className="text-cream/90 transition hover:text-gold lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="size-6" />
            </button>
            <a href="#top" className="flex shrink-0 items-center justify-center gap-3" aria-label="Indiebrine home">
              <Image
                src="/indiebrine-logo.jpeg"
                alt="Indiebrine"
                width={100}
                height={100}
                priority
                className="h-10 w-10 rounded-full object-cover ring-1 ring-gold/40 sm:h-12 sm:w-12"
              />
              <div className="hidden flex-col leading-none sm:flex lg:hidden xl:flex">
                <span className="font-serif text-lg font-bold tracking-tight text-cream">INDIEBRINE</span>
                <span className="text-[8px] tracking-[0.2em] text-gold/80 uppercase">The Essence of India</span>
              </div>
            </a>
          </div>

          {/* Center: Navigation */}
          <nav className="hidden items-center gap-8 lg:flex">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="group relative text-[13px] font-medium tracking-widest uppercase text-cream/80 transition hover:text-gold"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-gold transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Right: Icons */}
          <div className="flex flex-1 items-center justify-end gap-5 lg:flex-none">
            <button className="text-cream/90 transition hover:text-gold" aria-label="Search">
              <Search className="size-5" />
            </button>
            <button className="hidden text-cream/90 transition hover:text-gold sm:block" aria-label="User">
              <Heart className="size-5" />
            </button>
            <button
              onClick={() => {
                setIsCheckout(false)
                setIsSuccess(false)
                setCartOpen(true)
              }}
              className="relative text-cream/90 transition hover:text-gold cursor-pointer"
              aria-label="Cart"
            >
              <ShoppingBag className="size-5" />
              {cartCount > 0 && (
                <span className="absolute -right-2 -top-2 flex size-4 items-center justify-center rounded-full bg-gold text-[10px] font-bold text-navy">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Sliding Cart Drawer */}
      <div
        className={cn(
          'fixed inset-0 z-[70]',
          cartOpen ? 'pointer-events-auto' : 'pointer-events-none',
        )}
      >
        {/* Backdrop */}
        <div
          className={cn(
            'absolute inset-0 bg-navy/70 backdrop-blur-sm transition-opacity duration-500',
            cartOpen ? 'opacity-100' : 'opacity-0',
          )}
          onClick={() => { if (!isPending) setCartOpen(false); }}
        />
        {/* Drawer container */}
        <div
          className={cn(
            'absolute right-0 top-0 h-full w-[90%] max-w-md bg-navy border-l border-gold/15 px-6 py-8 shadow-luxe flex flex-col justify-between transition-transform duration-500 ease-out z-10 text-cream',
            cartOpen ? 'translate-x-0' : 'translate-x-full',
          )}
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-gold/10 pb-4 mb-4">
            <h3 className="font-serif text-xl font-bold text-cream">
              {isSuccess ? 'Order Status' : isCheckout ? 'Checkout Details' : `Your Bag (${cartCount})`}
            </h3>
            <button
              onClick={() => { if (!isPending) setCartOpen(false); }}
              className="text-cream/50 hover:text-gold transition-colors cursor-pointer"
              disabled={isPending}
            >
              <X className="size-6" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto pr-1 space-y-4">
            {isSuccess ? (
              <div className="text-center py-12 space-y-4">
                <CheckCircle className="size-16 text-green-400 mx-auto" />
                <h4 className="font-serif text-2xl font-bold text-cream">Order Successful!</h4>
                <p className="text-sm text-cream/70">
                  Thank you, <strong>{customerName}</strong>! Your order has been placed. We are preparing it using our heritage recipes.
                </p>
                <p className="text-xs text-gold font-bold uppercase tracking-wider">
                  Cash on Delivery
                </p>
                <button
                  onClick={() => {
                    setIsSuccess(false)
                    setCartOpen(false)
                    setIsCheckout(false)
                    setCustomerName('')
                    setCustomerEmail('')
                    setCustomerPhone('')
                    setDeliveryAddress(emptyAddress)
                  }}
                  className="mt-6 w-full bg-gold hover:bg-[#cda62f] text-navy font-bold py-3.5 rounded-lg text-xs uppercase tracking-widest transition-all cursor-pointer"
                >
                  Continue Shopping
                </button>
              </div>
            ) : isCheckout ? (
              <form onSubmit={handlePlaceOrder} className="space-y-4 text-left">
                {/* Checkout form fields */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-cream/70 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-4 py-2.5 bg-[#0a0f1d] border border-gold/10 rounded-lg text-sm text-cream placeholder-cream/30 focus:outline-none focus:border-gold/50"
                    placeholder="Aditya Yadav"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-cream/70 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="w-full px-4 py-2.5 bg-[#0a0f1d] border border-gold/10 rounded-lg text-sm text-cream placeholder-cream/30 focus:outline-none focus:border-gold/50"
                    placeholder="aditya@example.com"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-cream/70 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full px-4 py-2.5 bg-[#0a0f1d] border border-gold/10 rounded-lg text-sm text-cream placeholder-cream/30 focus:outline-none focus:border-gold/50"
                    placeholder="9876543210"
                  />
                </div>

                <AddressMapPicker value={deliveryAddress} onChange={setDeliveryAddress} />

                {/* Subtotal Summary */}
                <div className="border-t border-gold/10 pt-4 space-y-2 text-xs">
                  <div className="flex justify-between text-cream/70">
                    <span>Subtotal:</span>
                    <span>₹{cartTotal}</span>
                  </div>
                  <div className="flex justify-between text-cream/70">
                    <span>Shipping:</span>
                    <span className="text-green-400 font-semibold">{cartTotal >= 999 ? 'FREE' : '₹99'}</span>
                  </div>
                  <div className="flex justify-between font-bold text-cream border-t border-gold/10 pt-2 text-sm">
                    <span>Total Amount:</span>
                    <span className="text-gold font-serif">₹{cartTotal >= 999 ? cartTotal : cartTotal + 99}</span>
                  </div>
                </div>

                {/* Submit / Back */}
                <div className="pt-4 space-y-2">
                  <button
                    type="submit"
                    disabled={isPending}
                    className="w-full bg-gold hover:bg-[#cda62f] disabled:bg-gold/40 text-navy font-bold py-3.5 rounded-lg text-xs uppercase tracking-widest transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    {isPending ? (
                      <>
                        <Loader2 className="size-4 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      'Confirm Order (Cash on Delivery)'
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsCheckout(false)}
                    disabled={isPending}
                    className="w-full text-center py-2.5 text-xs uppercase tracking-widest text-cream/60 hover:text-cream transition-colors cursor-pointer"
                  >
                    Back to Bag
                  </button>
                </div>
              </form>
            ) : cart.length === 0 ? (
              <div className="text-center py-16 text-cream/40">
                <ShoppingBag className="size-16 mx-auto mb-3 opacity-20" />
                <p className="text-sm">Your shopping bag is empty.</p>
                <button
                  onClick={() => setCartOpen(false)}
                  className="btn-gold mt-6 inline-flex h-11 items-center justify-center px-6 rounded-full text-xs font-bold tracking-wide uppercase transition-all"
                >
                  Shop Now
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {cart.map((item) => (
                  <div key={`${item.id}-${item.weight}`} className="flex gap-4 p-3 bg-[#0a0f1d] border border-gold/10 rounded-lg">
                    {/* Item Image */}
                    <div className="relative size-16 bg-white rounded border border-gold/5 overflow-hidden flex items-center justify-center shrink-0">
                      <Image
                        src={item.image || '/placeholder.svg'}
                        alt={item.name}
                        fill
                        sizes="64px"
                        className="object-contain p-1"
                      />
                    </div>
                    {/* Item Info */}
                    <div className="flex-1 flex flex-col justify-between text-xs">
                      <div>
                        <div className="flex justify-between items-start gap-1">
                          <h4 className="font-bold text-cream text-[13px]">{item.name}</h4>
                          <button
                            onClick={() => removeFromCart(item.id, item.weight)}
                            className="text-cream/40 hover:text-red-400 cursor-pointer"
                          >
                            <Trash2 className="size-3.5" />
                          </button>
                        </div>
                        <p className="text-cream/50 mt-0.5">Weight: {item.weight}</p>
                      </div>

                      <div className="flex justify-between items-baseline mt-2">
                        {/* Quantity Controls */}
                        <div className="flex items-center gap-2.5">
                          <button
                            onClick={() => updateQuantity(item.id, item.weight, item.quantity - 1)}
                            className="size-5 flex items-center justify-center rounded border border-gold/20 text-cream hover:bg-white/5 cursor-pointer"
                          >
                            <Minus className="size-3" strokeWidth={2.5} />
                          </button>
                          <span className="font-bold w-3 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.weight, item.quantity + 1)}
                            className="size-5 flex items-center justify-center rounded border border-gold/20 text-cream hover:bg-white/5 cursor-pointer"
                          >
                            <Plus className="size-3" strokeWidth={2.5} />
                          </button>
                        </div>
                        {/* Item Total */}
                        <span className="font-serif text-gold font-bold text-sm">₹{item.price * item.quantity}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Cart Footer */}
          {!isCheckout && !isSuccess && cart.length > 0 && (
            <div className="border-t border-gold/15 pt-4 space-y-4">
              <div className="flex justify-between items-baseline">
                <span className="text-sm font-semibold text-cream/70">Subtotal:</span>
                <span className="font-serif text-2xl font-bold text-gold">₹{cartTotal}</span>
              </div>
              <p className="text-[10px] text-cream/50 italic">
                Shipping and taxes calculated at checkout. Free shipping on orders above ₹999.
              </p>
              <button
                onClick={() => setIsCheckout(true)}
                className="w-full bg-gold hover:bg-[#cda62f] text-navy font-bold py-3.5 rounded-lg text-xs uppercase tracking-widest transition-all cursor-pointer shadow-md shadow-gold/10"
              >
                Proceed to Checkout
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={cn(
          'fixed inset-0 z-[60] lg:hidden',
          open ? 'pointer-events-auto' : 'pointer-events-none',
        )}
      >
        <div
          className={cn(
            'absolute inset-0 bg-navy/70 backdrop-blur-sm transition-opacity duration-500',
            open ? 'opacity-100' : 'opacity-0',
          )}
          onClick={() => setOpen(false)}
        />
        <div
          className={cn(
            'absolute left-0 top-0 h-full w-[80%] max-w-sm bg-navy px-7 py-8 shadow-luxe transition-transform duration-500 ease-out',
            open ? 'translate-x-0' : '-translate-x-full',
          )}
        >
          <div className="flex items-center justify-between">
            <Image
              src="/indiebrine-logo.jpeg"
              alt="Indiebrine"
              width={56}
              height={56}
              className="size-12 rounded-full object-cover ring-1 ring-gold/40"
            />
            <button
              onClick={() => setOpen(false)}
              className="text-cream/80 transition hover:text-gold"
              aria-label="Close menu"
            >
              <X className="size-6" />
            </button>
          </div>
          <nav className="mt-10 flex flex-col gap-1">
            {links.map((l, i) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-gold/10 py-4 font-serif text-2xl text-cream transition hover:text-gold"
                style={{ transitionDelay: `${i * 40}ms` }}
              >
                {l.label}
              </a>
            ))}
          </nav>
          <a
            href="#best-sellers"
            onClick={() => setOpen(false)}
            className="btn-gold mt-10 flex h-12 items-center justify-center rounded-full text-sm font-semibold tracking-wide transition-all"
          >
            Shop the Collection
          </a>
        </div>
      </div>
    </>
  )
}
