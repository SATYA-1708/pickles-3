'use client'

import { useState, useTransition } from 'react'
import { Star, Quote, PenLine, X, CheckCircle, Loader2 } from 'lucide-react'
import { Ornament } from '@/components/ornament'
import { Reveal } from '@/components/reveal'
import { createReviewAction } from '@/app/admin/actions'

type ReviewData = {
  id: string
  customerName: string
  location: string
  rating: number
  text: string
}

export function Reviews({ reviews }: { reviews: ReviewData[] }) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [customerName, setCustomerName] = useState('')
  const [location, setLocation] = useState('')
  const [rating, setRating] = useState(5)
  const [text, setText] = useState('')
  const [isSuccess, setIsSuccess] = useState(false)
  const [isPending, startTransition] = useTransition()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    startTransition(async () => {
      try {
        await createReviewAction({ customerName, location, rating, text })
        setIsSuccess(true)
      } catch {
        alert('Failed to submit review. Please try again.')
      }
    })
  }

  const resetForm = () => {
    setIsSuccess(false)
    setIsModalOpen(false)
    setCustomerName('')
    setLocation('')
    setRating(5)
    setText('')
  }

  const avgRating = reviews.length > 0
    ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
    : '5.0'

  return (
    <section id="reviews" className="relative bg-cream py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <Reveal className="text-center">
          <Ornament className="mb-5" />
          <h2 className="font-serif text-3xl tracking-tight text-navy text-balance sm:text-5xl">
            Loved by Families Across India
          </h2>
          <div className="mt-4 flex items-center justify-center gap-2">
            <div className="flex text-gold">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-5 fill-gold" />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">
              {avgRating} / 5 from {reviews.length.toLocaleString()}+ reviews
            </span>
          </div>
          <button
            onClick={() => { setIsSuccess(false); setIsModalOpen(true) }}
            className="mt-6 inline-flex items-center gap-2 bg-navy hover:bg-navy-800 text-cream px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all cursor-pointer shadow-md"
          >
            <PenLine className="size-4" />
            Write a Review
          </button>
        </Reveal>

        {reviews.length > 0 && (
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {reviews.map((r, i) => (
              <Reveal key={r.id} delay={i * 110}>
                <figure className="hover-lift flex h-full flex-col rounded-3xl border border-gold/15 bg-card p-7 shadow-luxe">
                  <Quote className="size-8 text-gold/40" />
                  <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-navy/80">
                    {r.text}
                  </blockquote>
                  <div className="mt-5 flex text-gold">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star
                        key={s}
                        className={`size-4 ${s < r.rating ? 'fill-gold text-gold' : 'text-gold/30'}`}
                      />
                    ))}
                  </div>
                  <figcaption className="mt-5 flex items-center gap-3 border-t border-border pt-5">
                    {/* Avatar circle with first letter */}
                    <div className="size-12 rounded-full bg-navy flex items-center justify-center ring-2 ring-gold/30 shrink-0">
                      <span className="font-serif text-lg font-bold text-gold">
                        {r.customerName.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <p className="font-serif text-base text-navy">{r.customerName}</p>
                      <p className="text-xs uppercase tracking-wide text-muted-foreground">{r.location}</p>
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        )}
      </div>

      {/* Write a Review Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-navy/60 backdrop-blur-sm"
            onClick={() => { if (!isPending) resetForm() }}
          />
          <div className="relative w-full max-w-lg bg-white text-navy p-7 rounded-2xl border border-gold/20 shadow-luxe z-10 overflow-y-auto max-h-[90vh]">
            <button
              onClick={resetForm}
              className="absolute top-4 right-4 text-muted-foreground hover:text-navy cursor-pointer"
              disabled={isPending}
            >
              <X className="size-5" />
            </button>

            {isSuccess ? (
              <div className="text-center py-8 space-y-4">
                <CheckCircle className="size-16 text-green-500 mx-auto" />
                <h3 className="font-serif text-2xl font-bold text-navy">Thank You!</h3>
                <p className="text-sm text-muted-foreground">
                  Your review has been submitted and is <strong>pending approval</strong>. It will appear on the storefront once our team reviews it.
                </p>
                <button
                  onClick={resetForm}
                  className="mt-6 bg-navy text-white text-xs font-bold uppercase tracking-widest px-6 py-3 rounded-full hover:bg-navy-800 transition-all cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h3 className="font-serif text-xl font-bold text-navy">Share Your Experience</h3>
                  <p className="text-xs text-muted-foreground mt-1">We love hearing from our customers!</p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-navy/70 mb-1.5">Your Name</label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-4 py-2.5 border border-border rounded-lg focus:outline-none focus:border-gold text-sm text-navy"
                    placeholder="e.g. Priya Sharma"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-navy/70 mb-1.5">Your City</label>
                  <input
                    type="text"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full px-4 py-2.5 border border-border rounded-lg focus:outline-none focus:border-gold text-sm text-navy"
                    placeholder="e.g. Mumbai"
                  />
                </div>

                {/* Star Rating Selector */}
                <div>
                  <label className="block text-xs font-bold text-navy/70 mb-2">Your Rating</label>
                  <div className="flex gap-1.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className="cursor-pointer transition-transform hover:scale-110"
                      >
                        <Star
                          className={`size-7 ${star <= rating ? 'fill-gold text-gold' : 'text-gold/30'}`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-navy/70 mb-1.5">Your Review</label>
                  <textarea
                    required
                    rows={4}
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    className="w-full px-4 py-2.5 border border-border rounded-lg focus:outline-none focus:border-gold text-sm text-navy resize-none"
                    placeholder="Tell us what you loved about our pickles..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isPending}
                  className="w-full bg-navy hover:bg-navy-800 disabled:bg-navy/40 text-white font-bold py-3.5 rounded-lg text-xs uppercase tracking-widest transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  {isPending ? (
                    <>
                      <Loader2 className="size-4 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    'Submit Review'
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
