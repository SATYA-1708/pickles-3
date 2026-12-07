'use client'

import { useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import { Ornament } from '@/components/ornament'
import { Reveal } from '@/components/reveal'

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)

  return (
    <section className="relative overflow-hidden bg-navy py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 grain opacity-60" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-gold/12 blur-[120px]" />

      <div className="relative mx-auto max-w-2xl px-4 text-center sm:px-6">
        <Reveal>
          <Ornament tone="gold" className="mb-6" />
          <h2 className="font-serif text-3xl leading-tight tracking-tight text-cream text-balance sm:text-5xl">
            Join the Indiebrine Family
          </h2>
          <p className="mx-auto mt-4 max-w-md text-cream/65">
            Subscribe for heirloom recipes, early access to new batches and
            <span className="text-gold"> 10% off</span> your first order.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault()
              if (email) setDone(true)
            }}
            className="mx-auto mt-9 flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="h-13 flex-1 rounded-full border border-gold/25 bg-cream/5 px-6 text-sm text-cream placeholder:text-cream/40 outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/20"
            />
            <button
              type="submit"
              disabled={done}
              className="btn-gold group inline-flex h-13 items-center justify-center gap-2 rounded-full px-7 text-sm font-semibold tracking-wide transition-all duration-300 disabled:opacity-80"
            >
              {done ? (
                <>
                  <Check className="size-4" /> Subscribed
                </>
              ) : (
                <>
                  Subscribe
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </>
              )}
            </button>
          </form>
          <p className="mt-4 text-xs text-cream/40">
            No spam, only good taste. Unsubscribe anytime.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
