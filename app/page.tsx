import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { FeaturesBar } from '@/components/features-bar'
import { BrandMarquee } from '@/components/brand-marquee'
import { FeaturedCategories } from '@/components/featured-categories'
import { BestSellers } from '@/components/best-sellers'
import { WhyChoose } from '@/components/why-choose'
import { OurStory } from '@/components/our-story'
import { HowWeMake } from '@/components/how-we-make'
import { Reviews } from '@/components/reviews'
import { InstagramGallery } from '@/components/instagram-gallery'
import { Newsletter } from '@/components/newsletter'
import { SiteFooter } from '@/components/site-footer'
import { MobileBottomNav } from '@/components/mobile-bottom-nav'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { prisma, ensureDbSeeded } from '@/lib/db'

export default async function Home() {
  await ensureDbSeeded()
  const dbProducts = await prisma.product.findMany({
    orderBy: { createdAt: 'desc' },
  })

  const products = dbProducts.map((p) => ({
    id: p.id,
    name: p.name,
    tagline: p.tagline,
    image: p.image,
    rating: p.rating,
    reviews: p.reviews,
    mrp: p.mrp,
    price: p.price,
    weights: p.weights.split(',').map((w) => w.trim()),
    bestseller: p.bestseller,
  }))

  const dbReviews = await prisma.review.findMany({
    where: { approved: true },
    orderBy: { createdAt: 'desc' },
  })

  return (
    <main className="relative overflow-x-hidden">
      <SiteHeader />
      <Hero />
      <FeaturesBar />
      <BrandMarquee />
      <FeaturedCategories />
      <BestSellers products={products} />
      <WhyChoose />
      <OurStory />
      <HowWeMake />
      <Reviews reviews={dbReviews} />
      <InstagramGallery />
      <Newsletter />
      <SiteFooter />
      <MobileBottomNav />
      <WhatsAppButton />
    </main>
  )
}
