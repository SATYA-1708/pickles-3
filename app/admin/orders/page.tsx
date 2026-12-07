import { redirect } from 'next/navigation'
import { getSession } from '@/lib/auth'
import { prisma, ensureDbSeeded } from '@/lib/db'
import OrdersManager from './orders-manager'

export default async function OrdersPage() {
  const session = await getSession()
  if (!session) {
    redirect('/admin/login')
  }

  await ensureDbSeeded()

  const orders = await prisma.order.findMany({
    orderBy: { createdAt: 'desc' },
  })

  return <OrdersManager initialOrders={orders} />
}
