import Image from 'next/image'
import { Sprout, Utensils, Sun, Package, Truck } from 'lucide-react'
import { Ornament } from '@/components/ornament'
import { Reveal } from '@/components/reveal'

const steps = [
  {
    icon: Sprout,
    title: 'Ingredients',
    desc: 'Hand-picked seasonal produce and whole spices from trusted farms.',
  },
  {
    icon: Utensils,
    title: 'Preparation',
    desc: 'Cut, salted and blended by hand using time-honoured recipes.',
  },
  {
    icon: Sun,
    title: 'Sun Curing',
    desc: 'Slow-matured under natural sunlight to deepen every flavour.',
  },
  {
    icon: Package,
    title: 'Packaging',
    desc: 'Sealed fresh in premium jars that protect taste and aroma.',
  },
  {
    icon: Truck,
    title: 'Delivery',
    desc: 'Carefully shipped across India, straight to your table.',
  },
]

export function HowWeMake() {
  return (
    <section id="process" className="relative overflow-hidden bg-navy py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 grain opacity-60" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <Reveal className="text-center">
          <Ornament tone="gold" className="mb-5" />
          <h2 className="font-serif text-3xl tracking-tight text-cream text-balance sm:text-5xl">
            How We Make It
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-cream/60">
            Five unhurried steps, from farm to your family&apos;s table.
          </p>
        </Reveal>

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="order-2 lg:order-1">
            <div className="relative">
              {/* vertical line */}
              <span className="absolute left-[27px] top-4 bottom-4 w-px bg-gradient-to-b from-gold/60 via-gold/30 to-transparent" />
              <ol className="space-y-8">
                {steps.map((s, i) => (
                  <li key={s.title} className="relative flex gap-6">
                    <div className="relative z-10 flex size-14 shrink-0 items-center justify-center rounded-2xl border border-gold/30 bg-navy-800 text-gold">
                      <s.icon className="size-6" strokeWidth={1.5} />
                      <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-gold text-[10px] font-bold text-navy">
                        {i + 1}
                      </span>
                    </div>
                    <div className="pt-1">
                      <h3 className="font-serif text-xl text-cream">{s.title}</h3>
                      <p className="mt-1.5 max-w-md text-sm leading-relaxed text-cream/60">
                        {s.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          <Reveal delay={120} className="order-1 lg:order-2">
            <div className="relative overflow-hidden rounded-[2rem] border border-gold/20 shadow-luxe-gold">
              <Image
                src="/process-sun.png"
                alt="Ceramic jars of pickle sun-curing under warm sunlight"
                width={900}
                height={1000}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent" />
              <p className="absolute bottom-6 left-6 right-6 font-serif text-xl text-cream">
                Sun-cured the traditional way — never rushed.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
