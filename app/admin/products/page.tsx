import { redirect } from 'next/navigation'
import { getSession } from '@/lib/auth'
import { prisma, ensureDbSeeded } from '@/lib/db'
import ProductsManager from './products-manager'

export default async function ProductsPage() {
  const session = await getSession()
  if (!session) {
    redirect('/admin/login')
  }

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

  return <ProductsManager initialProducts={products} />
}
