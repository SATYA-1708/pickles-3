'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { prisma, ensureDbSeeded } from '@/lib/db'
import { getSession, setSessionCookie, removeSessionCookie } from '@/lib/auth'

const DEFAULT_USERNAME = process.env.ADMIN_USERNAME || 'admin'
const DEFAULT_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123'

async function requireAuth() {
  const session = await getSession()
  if (!session) {
    throw new Error('Unauthorized')
  }
  return session
}

// Authentication
export async function loginAction(prevState: any, formData: FormData) {
  const username = formData.get('username') as string
  const password = formData.get('password') as string

  if (username === DEFAULT_USERNAME && password === DEFAULT_PASSWORD) {
    await setSessionCookie(username)
    redirect('/admin/dashboard')
  } else {
    return { error: 'Invalid username or password' }
  }
}

export async function logoutAction() {
  await removeSessionCookie()
  redirect('/admin/login')
}

// Products CRUD
export async function createProductAction(data: {
  name: string
  tagline: string
  price: number
  mrp: number
  bestseller: boolean
  image: string
  weights: string
}) {
  await requireAuth()
  await ensureDbSeeded()

  await prisma.product.create({
    data: {
      name: data.name,
      tagline: data.tagline,
      price: data.price,
      mrp: data.mrp,
      bestseller: data.bestseller,
      image: data.image || '/placeholder.svg',
      weights: data.weights,
    },
  })

  revalidatePath('/')
  revalidatePath('/admin/products')
  return { success: true }
}

export async function updateProductAction(
  id: string,
  data: {
    name: string
    tagline: string
    price: number
    mrp: number
    bestseller: boolean
    image: string
    weights: string
  }
) {
  await requireAuth()
  await ensureDbSeeded()

  await prisma.product.update({
    where: { id },
    data: {
      name: data.name,
      tagline: data.tagline,
      price: data.price,
      mrp: data.mrp,
      bestseller: data.bestseller,
      image: data.image,
      weights: data.weights,
    },
  })

  revalidatePath('/')
  revalidatePath('/admin/products')
  return { success: true }
}

export async function deleteProductAction(id: string) {
  await requireAuth()
  await ensureDbSeeded()

  await prisma.product.delete({
    where: { id },
  })

  revalidatePath('/')
  revalidatePath('/admin/products')
  return { success: true }
}

// Orders Management
export async function createOrderAction(data: {
  customerName: string
  customerEmail: string
  customerPhone: string
  addressLine: string
  city: string
  state: string
  pincode: string
  latitude: number | null
  longitude: number | null
  productName: string
  weight: string
  quantity: number
  totalPrice: number
}) {
  await ensureDbSeeded()

  const newOrder = await prisma.order.create({
    data: {
      customerName: data.customerName,
      customerEmail: data.customerEmail,
      customerPhone: data.customerPhone,
      addressLine: data.addressLine,
      city: data.city,
      state: data.state,
      pincode: data.pincode,
      latitude: data.latitude,
      longitude: data.longitude,
      productName: data.productName,
      weight: data.weight,
      quantity: data.quantity,
      totalPrice: data.totalPrice,
      status: 'Pending',
    },
  })

  revalidatePath('/admin/dashboard')
  revalidatePath('/admin/orders')
  return { success: true, orderId: newOrder.id }
}

export async function updateOrderStatusAction(id: string, status: string) {
  await requireAuth()
  await ensureDbSeeded()

  await prisma.order.update({
    where: { id },
    data: { status },
  })

  revalidatePath('/admin/dashboard')
  revalidatePath('/admin/orders')
  return { success: true }
}

export async function deleteOrderAction(id: string) {
  await requireAuth()
  await ensureDbSeeded()

  await prisma.order.delete({
    where: { id },
  })

  revalidatePath('/admin/dashboard')
  revalidatePath('/admin/orders')
  return { success: true }
}

// Reviews Management
export async function createReviewAction(data: {
  customerName: string
  location: string
  rating: number
  text: string
}) {
  await ensureDbSeeded()

  const review = await prisma.review.create({
    data: {
      customerName: data.customerName,
      location: data.location,
      rating: data.rating,
      text: data.text,
      approved: false,
    },
  })

  revalidatePath('/')
  revalidatePath('/admin/reviews')
  return { success: true, reviewId: review.id }
}

export async function approveReviewAction(id: string) {
  await requireAuth()
  await ensureDbSeeded()

  await prisma.review.update({
    where: { id },
    data: { approved: true },
  })

  revalidatePath('/')
  revalidatePath('/admin/reviews')
  return { success: true }
}

export async function deleteReviewAction(id: string) {
  await requireAuth()
  await ensureDbSeeded()

  await prisma.review.delete({
    where: { id },
  })

  revalidatePath('/')
  revalidatePath('/admin/reviews')
  return { success: true }
}
