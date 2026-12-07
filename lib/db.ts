import { PrismaClient } from '@prisma/client'
import { products as defaultProducts } from './products'

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient }

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient()

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma

let isSeeded = false

export async function ensureDbSeeded() {
  if (isSeeded) return
  try {
    const productCount = await prisma.product.count()
    if (productCount === 0) {
      console.log('Seeding default products into SQLite database...')
      for (const p of defaultProducts) {
        await prisma.product.create({
          data: {
            id: p.id,
            name: p.name,
            tagline: p.tagline,
            image: p.image,
            rating: p.rating,
            reviews: p.reviews,
            mrp: p.mrp,
            price: p.price,
            weights: p.weights.join(', '),
            bestseller: !!p.bestseller,
          },
        })
      }
      console.log('Database seeding completed successfully.')
    }

    // Seed default reviews
    const reviewCount = await prisma.review.count()
    if (reviewCount === 0) {
      console.log('Seeding default reviews...')
      const defaultReviews = [
        {
          customerName: 'Priya Sharma',
          location: 'Mumbai',
          rating: 5,
          text: 'The mango pickle tastes exactly like my mother used to make. It brought back so many memories with the very first bite. Absolutely divine.',
          approved: true,
        },
        {
          customerName: 'Arjun Mehta',
          location: 'Bengaluru',
          rating: 5,
          text: 'You can taste the quality and care in every jar. The packaging feels premium and the flavours are bold yet balanced. My pantry staple now.',
          approved: true,
        },
        {
          customerName: 'Rajesh Iyer',
          location: 'Chennai',
          rating: 5,
          text: 'Finally a pickle brand that respects tradition. No shortcuts, no artificial taste — just honest, sun-cured flavour. Worth every rupee.',
          approved: true,
        },
      ]
      for (const r of defaultReviews) {
        await prisma.review.create({ data: r })
      }
      console.log('Review seeding completed.')
    }

    isSeeded = true
  } catch (error) {
    console.error('Error during database auto-seeding:', error)
  }
}
