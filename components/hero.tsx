import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-navy pt-16 pb-12 lg:pt-32 lg:pb-32"
    >
      {/* ambient glow */}
      <div className="pointer-events-none absolute inset-0 grain opacity-40" />
      <div className="pointer-events-none absolute -top-40 right-[-10%] h-[600px] w-[600px] rounded-full bg-gold/10 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-10">
        {/* Copy */}
        <div className="flex flex-col lg:items-start lg:text-left">
          <div className="mb-6 flex flex-col items-start">
            <Image
              src="/indiebrine-logo.jpeg"
              alt="Indiebrine Logo"
              width={100}
              height={100}
              className="mb-4 h-16 w-16 rounded-full"
            />
            <p className="font-serif text-[10px] tracking-[0.3em] text-gold uppercase sm:text-xs">
              The Essence of India, — one jar at a time. —
            </p>
          </div>

          <h1 className="font-serif text-[2.25rem] leading-[1.1] font-bold tracking-tight text-white sm:text-5xl lg:text-[4.5rem] text-balance">
            AUTHENTIC <br />
            <span className="text-gold">INDIAN PICKLES,</span> <br />
            CRAFTED WITH <br />
            TRADITION
          </h1>
          
          <p className="mt-6 max-w-lg text-sm leading-relaxed text-cream/70 sm:text-lg">
            Bringing generations of traditional recipes to your table.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row lg:justify-start">
            <a
              href="#best-sellers"
              className="btn-gold flex h-12 items-center justify-center gap-2 rounded-md px-8 text-[11px] font-bold tracking-widest uppercase transition-all"
            >
              Shop Now
              <ArrowRight className="size-4" />
            </a>
            <a
              href="#story"
              className="flex h-12 items-center justify-center gap-3 border border-gold/40 px-8 text-[11px] font-bold tracking-widest uppercase text-cream transition-all hover:bg-gold/5"
            >
              Explore Our Story
            </a>
          </div>

          {/* Slider dots indicator */}
          <div className="mt-8 flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-gold" />
            <span className="h-2 w-2 rounded-full bg-gold/30" />
            <span className="h-2 w-2 rounded-full bg-gold/30" />
          </div>
        </div>

        {/* Image Area - On mobile this moves below, on desktop it's right */}
        <div className="relative mt-4 lg:mt-0">
          <div className="absolute left-1/2 top-1/2 -z-0 h-full w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/10 blur-[80px]" />
          
          {/* Desktop Image */}
          <div className="relative hidden lg:block overflow-hidden rounded-2xl shadow-2xl transition-transform duration-700 hover:scale-[1.02]">
            <Image
              src="/hero-desktop.png"
              alt="Artisanal Indian Pickle Collection - Desktop"
              width={1000}
              height={800}
              priority
              className="w-full object-cover"
            />
          </div>

          {/* Mobile Image */}
          <div className="relative lg:hidden overflow-hidden rounded-2xl transition-transform duration-700 hover:scale-[1.02]">
            <Image
              src="/hero-mobile.png"
              alt="Artisanal Indian Pickle Collection - Mobile"
              width={1000}
              height={1200}
              priority
              className="w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="font-serif text-2xl text-gold sm:text-3xl">{value}</p>
      <p className="mt-1 text-xs tracking-wide text-cream/55">{label}</p>
    </div>
  )
}
