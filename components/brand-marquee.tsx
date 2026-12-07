const items = [
  'Sun-Cured in Small Batches',
  'Cold-Pressed Mustard Oil',
  'No Artificial Preservatives',
  'Traditional Family Recipes',
  '100% Natural Ingredients',
  'Pan India Delivery',
]

export function BrandMarquee() {
  return (
    <div className="overflow-hidden border-y border-gold/20 bg-navy py-4">
      <div className="flex w-max animate-marquee">
        {[...items, ...items].map((item, i) => (
          <div key={i} className="flex items-center">
            <span className="whitespace-nowrap px-8 font-serif text-lg tracking-wide text-cream/85 sm:text-xl">
              {item}
            </span>
            <span className="text-gold" aria-hidden="true">
              ✦
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
