import Image from 'next/image'
import { categories } from '@/lib/products'
import { Ornament } from '@/components/ornament'
import { Reveal } from '@/components/reveal'

export function FeaturedCategories() {
  return (
    <section id="categories" className="relative bg-white py-16 sm:py-20 border-b border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <Reveal className="text-center">
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="h-px w-8 bg-gold/50" />
            <h2 className="font-serif text-sm tracking-[0.4em] font-bold text-gold uppercase">
              Shop by Category
            </h2>
            <span className="h-px w-8 bg-gold/50" />
          </div>
        </Reveal>

        <div className="mt-10 flex flex-wrap justify-center gap-x-4 gap-y-8 sm:mt-14 sm:grid sm:grid-cols-3 lg:grid-cols-5 lg:gap-8">
          {categories.map((cat, i) => (
            <Reveal
              key={cat.name}
              delay={i * 80}
              className="group flex flex-col items-center w-[calc(33.33%-1rem)] sm:w-auto"
            >
              <a href="#best-sellers" className="flex flex-col items-center">
                <div className="relative aspect-square w-full max-w-[150px] overflow-hidden rounded-full border border-gold/10 bg-cream p-3 shadow-sm transition-all duration-500 group-hover:border-gold group-hover:shadow-luxe-gold">
                  <div className="relative h-full w-full overflow-hidden rounded-full">
                    <Image
                      src={cat.image || '/placeholder.svg'}
                      alt={cat.name}
                      fill
                      sizes="(max-width: 768px) 40vw, 150px"
                      className="object-cover scale-110 transition-transform duration-700 group-hover:scale-125"
                    />
                  </div>
                </div>
                <h3 className="mt-5 text-center font-bold text-[13px] tracking-widest uppercase text-navy transition-colors group-hover:text-gold">
                  {cat.name}
                </h3>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
