import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { Ornament } from '@/components/ornament'
import { Reveal } from '@/components/reveal'

export function OurStory() {
  return (
    <section id="story" className="relative bg-cream py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-10">
        {/* Image */}
        <Reveal className="relative">
          <div className="relative overflow-hidden rounded-[2rem] shadow-luxe">
            <Image
              src="/story.png"
              alt="Traditional hands preparing mango pickle with spices"
              width={900}
              height={1000}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="glass-cream absolute -bottom-6 -right-4 max-w-[200px] rounded-2xl p-5 shadow-luxe sm:-right-8">
            <p className="font-serif text-3xl text-green">Est. 1962</p>
            <p className="mt-1 text-sm text-navy/70">
              A recipe born in our grandmother&apos;s kitchen.
            </p>
          </div>
        </Reveal>

        {/* Copy */}
        <Reveal delay={120}>
          <Ornament className="mb-5 justify-start" />
          <h2 className="font-serif text-3xl leading-tight tracking-tight text-navy text-balance sm:text-5xl">
            A Taste of Home, Preserved Through Generations
          </h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
            <p>
              Indiebrine began at a single wooden table, where our grandmother
              hand-cut the season&apos;s first mangoes and layered them with spice
              and patience. Every jar carried a story — of monsoons, of family,
              of India.
            </p>
            <p>
              Today we honour that ritual exactly as she taught us. Sun-cured in
              small batches, seasoned by hand and never rushed, our pickles bring
              the warmth of a home kitchen to tables across the country.
            </p>
          </div>

          <blockquote className="mt-8 border-l-2 border-gold pl-5 font-serif text-xl italic text-navy">
            &ldquo;The essence of India, one jar at a time.&rdquo;
          </blockquote>

          <a
            href="#process"
            className="group mt-9 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-green transition hover:text-gold"
          >
            See How We Make It
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
