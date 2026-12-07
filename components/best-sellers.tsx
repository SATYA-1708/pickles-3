'use client'

import { useState } from 'react'
import { ArrowRight, ChevronUp } from 'lucide-react'
import type { Product } from '@/lib/products'
import { ProductCard } from '@/components/product-card'
import { Ornament } from '@/components/ornament'
import { Reveal } from '@/components/reveal'

export function BestSellers({ products }: { products: Product[] }) {
  const [showAll, setShowAll] = useState(false)

  const bestSellers = products.filter((p) => p.bestseller)
  const baseProducts = bestSellers.length > 0 ? bestSellers : products
  const finalProducts = showAll ? baseProducts : baseProducts.slice(0, 5)

  return (
    <section id="best-sellers" className="relative bg-white py-16 sm:py-20 border-b border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <Reveal className="flex flex-col items-center text-center">
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="h-px w-8 bg-gold/50" />
            <h2 className="font-serif text-sm tracking-[0.4em] font-bold text-gold uppercase">
              Best Sellers
            </h2>
            <span className="h-px w-8 bg-gold/50" />
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {finalProducts.map((product, i) => (
            <Reveal key={product.id} delay={(i % 5) * 60}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>

        {baseProducts.length > 5 && (
          <Reveal className="mt-16 flex justify-end">
            <button
              onClick={() => setShowAll(!showAll)}
              className="group inline-flex items-center gap-2 text-[11px] font-bold tracking-widest uppercase text-gold transition-all hover:text-navy cursor-pointer bg-transparent border-none outline-none"
            >
              {showAll ? (
                <>
                  Show Less
                  <ChevronUp className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
                </>
              ) : (
                <>
                  View All Products
                  <ArrowRight className="size-3 transition-transform duration-300 group-hover:translate-x-1" />
                </>
              )}
            </button>
          </Reveal>
        )}
      </div>
    </section>
  )
}
