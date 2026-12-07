'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Star } from 'lucide-react'
import type { Product } from '@/lib/products'
import { useCart } from '@/lib/cart-context'

export function ProductCard({ product }: { product: Product }) {
  const [weight, setWeight] = useState(product.weights[1] ?? product.weights[0])
  const [added, setAdded] = useState(false)
  const { addToCart } = useCart()

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      image: product.image,
      price: product.price,
      weight,
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <div className="group flex flex-col bg-white p-4 border border-border shadow-sm transition-all duration-300 hover:shadow-md h-full">
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-cream/30 mb-5">
        <Image
          src={product.image || '/placeholder.svg'}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-contain p-4 transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {product.bestseller && (
          <div className="absolute top-0 left-0 bg-[#d9b867] px-3 py-1 text-[9px] font-bold uppercase tracking-wider text-white">
            Bestseller
          </div>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col">
        <h3 className="font-serif text-base font-bold text-navy mb-1">{product.name}</h3>
        <p className="text-[11px] text-muted-foreground mb-3 italic">({product.tagline})</p>
        
        <div className="flex items-center gap-1 text-[#d4af37] mb-4">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="size-3 fill-current" />
            ))}
          </div>
          <span className="text-[10px] text-muted-foreground">({product.reviews})</span>
        </div>

        <div className="mt-auto">
          <div className="flex items-baseline justify-between mb-4">
            <span className="font-serif text-xl font-bold text-navy">₹{product.price}</span>
            {/* Weight selector */}
            <select
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className="text-[11px] font-medium text-muted-foreground bg-transparent border border-gold/10 px-2 py-0.5 rounded cursor-pointer focus:outline-none"
            >
              {product.weights.map((w) => (
                <option key={w} value={w}>
                  {w}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={handleAddToCart}
            className={`w-full py-3 px-4 text-[11px] font-bold tracking-widest uppercase transition-all cursor-pointer ${
              added 
                ? 'bg-green-600 text-white hover:bg-green-700' 
                : 'bg-navy text-white hover:bg-navy-800'
            }`}
          >
            {added ? 'Added ✓' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  )
}

