import Image from 'next/image'
import { Ornament } from '@/components/ornament'
import { Reveal } from '@/components/reveal'

function Instagram(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
    </svg>
  )
}

const shots = [
  '/insta-1.png',
  '/insta-3.png',
  '/insta-2.png',
  '/insta-6.png',
  '/insta-5.png',
  '/insta-4.png',
]

export function InstagramGallery() {
  return (
    <section className="relative bg-cream py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <Reveal className="text-center">
          <Ornament className="mb-5" />
          <h2 className="font-serif text-3xl tracking-tight text-navy text-balance sm:text-5xl">
            From Our Kitchen to Your Feed
          </h2>
          <a
            href="https://instagram.com"
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-green transition hover:text-gold"
          >
            <Instagram className="size-4" />
            @indiebrine
          </a>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {shots.map((src, i) => (
            <Reveal
              key={src}
              delay={(i % 6) * 60}
              className={cnItem(i)}
            >
              <a
                href="https://instagram.com"
                className="group relative block aspect-square overflow-hidden rounded-2xl"
              >
                <Image
                  src={src || '/placeholder.svg'}
                  alt="Indiebrine lifestyle photography"
                  fill
                  sizes="(max-width: 768px) 50vw, 16vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-navy/50 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <Instagram className="size-7 text-gold" />
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function cnItem(i: number) {
  // make the first tile larger on desktop for a magazine feel
  return i === 0 ? 'col-span-2 row-span-2 lg:col-span-2 lg:row-span-2' : ''
}
