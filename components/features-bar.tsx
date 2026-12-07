import { Leaf, Flame, ShieldCheck, MapPin, PackageCheck, Headphones } from 'lucide-react'

const features = [
  {
    icon: Leaf,
    title: '100% Natural Ingredients',
    description: 'No chemicals, no artificial flavours or colours.',
  },
  {
    icon: Flame,
    title: 'Traditional Recipes',
    description: 'Made using age-old Indian recipes.',
  },
  {
    icon: ShieldCheck,
    title: 'No Added Preservatives',
    description: 'Only pure ingredients & authentic taste.',
  },
  {
    icon: PackageCheck,
    title: 'Handmade In Small Batches',
    description: 'Carefully crafted for quality & taste.',
  },
  {
    icon: MapPin,
    title: 'Pan India Delivery',
    description: 'Delivering happiness to every home.',
  },
]

export function FeaturesBar() {
  return (
    <section className="relative z-10 border-b border-border bg-white py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-2 justify-items-center gap-y-10 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group flex flex-col items-center text-center max-w-[180px]"
            >
              <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-cream transition-all duration-300 group-hover:bg-gold/20 group-hover:scale-110">
                <feature.icon className="size-6 text-secondary transition-colors group-hover:text-gold" />
              </div>
              <h3 className="mb-2 text-xs font-bold tracking-tight text-navy uppercase sm:text-[13px]">
                {feature.title}
              </h3>
              <p className="text-[11px] leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
