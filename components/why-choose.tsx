import { Leaf, ScrollText, ShieldCheck, ChefHat, Truck, Gift } from 'lucide-react'
import { Ornament } from '@/components/ornament'
import { Reveal } from '@/components/reveal'

const features = [
  {
    icon: Leaf,
    title: '100% Natural Ingredients',
    desc: 'Sourced from trusted farms — nothing you can’t pronounce.',
  },
  {
    icon: ScrollText,
    title: 'Traditional Recipes',
    desc: 'Passed down through three generations of our family.',
  },
  {
    icon: ShieldCheck,
    title: 'No Artificial Preservatives',
    desc: 'Preserved the old way, with salt, spice and sunshine.',
  },
  {
    icon: ChefHat,
    title: 'Handmade in Small Batches',
    desc: 'Crafted by hand for consistency in every single jar.',
  },
  {
    icon: Truck,
    title: 'Pan India Delivery',
    desc: 'Carefully packed and delivered fresh to your doorstep.',
  },
  {
    icon: Gift,
    title: 'Premium Packaging',
    desc: 'Gift-worthy jars that honour the craft inside.',
  },
]

export function WhyChoose() {
  return (
    <section className="relative overflow-hidden bg-navy py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 grain opacity-60" />
      <div className="pointer-events-none absolute -right-24 top-1/4 h-96 w-96 rounded-full bg-gold/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <Reveal className="text-center">
          <Ornament tone="gold" className="mb-5" />
          <h2 className="font-serif text-3xl tracking-tight text-cream text-balance sm:text-5xl">
            Why Families Choose{' '}
            <span className="text-gradient-gold">Indiebrine</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-cream/60">
            Every jar is a promise — of purity, patience and heritage flavour.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 90}>
              <div className="group glass-dark hover-lift h-full rounded-3xl p-7 transition-all duration-500 hover:border-gold/40">
                <div className="flex size-14 items-center justify-center rounded-2xl bg-gold/12 text-gold transition-all duration-500 group-hover:bg-gold group-hover:text-navy">
                  <f.icon className="size-6" strokeWidth={1.5} />
                </div>
                <h3 className="mt-6 font-serif text-xl text-cream">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cream/60">{f.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
