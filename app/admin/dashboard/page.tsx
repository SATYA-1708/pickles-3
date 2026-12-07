import { redirect } from 'next/navigation'
import { getSession } from '@/lib/auth'
import { prisma, ensureDbSeeded } from '@/lib/db'
import { IndianRupee, ShoppingBag, Tag, Users } from 'lucide-react'

export default async function DashboardPage() {
  const session = await getSession()
  if (!session) {
    redirect('/admin/login')
  }

  await ensureDbSeeded()

  // Fetch metrics
  const productCount = await prisma.product.count()
  const orders = await prisma.order.findMany({
    orderBy: { createdAt: 'desc' },
  })

  const totalOrders = orders.length
  const totalRevenue = orders.reduce((sum, order) => sum + order.totalPrice, 0)
  const pendingOrders = orders.filter((o) => o.status === 'Pending').length

  const recentOrders = orders.slice(0, 5)

  return (
    <div className="space-y-8">
      {/* Title */}
      <div>
        <h1 className="font-serif text-3xl font-bold text-cream">Dashboard Overview</h1>
        <p className="text-sm text-cream/60">Live metrics and recent customer activities.</p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {/* Revenue Card */}
        <div className="bg-navy p-6 rounded-xl border border-gold/15 flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-xs font-bold tracking-wider text-cream/50 uppercase">Total Revenue</p>
            <p className="text-2xl font-serif font-bold text-gold">₹{totalRevenue.toFixed(2)}</p>
          </div>
          <div className="p-3 bg-gold/10 rounded-lg text-gold">
            <IndianRupee className="size-6" />
          </div>
        </div>

        {/* Orders Card */}
        <div className="bg-navy p-6 rounded-xl border border-gold/15 flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-xs font-bold tracking-wider text-cream/50 uppercase">Total Orders</p>
            <p className="text-2xl font-serif font-bold text-gold">{totalOrders}</p>
          </div>
          <div className="p-3 bg-gold/10 rounded-lg text-gold">
            <ShoppingBag className="size-6" />
          </div>
        </div>

        {/* Active Products Card */}
        <div className="bg-navy p-6 rounded-xl border border-gold/15 flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-xs font-bold tracking-wider text-cream/50 uppercase">Active Products</p>
            <p className="text-2xl font-serif font-bold text-gold">{productCount}</p>
          </div>
          <div className="p-3 bg-gold/10 rounded-lg text-gold">
            <Tag className="size-6" />
          </div>
        </div>

        {/* Pending Orders Card */}
        <div className="bg-navy p-6 rounded-xl border border-gold/15 flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-xs font-bold tracking-wider text-cream/50 uppercase">Pending Orders</p>
            <p className="text-2xl font-serif font-bold text-gold">{pendingOrders}</p>
          </div>
          <div className="p-3 bg-gold/10 rounded-lg text-gold">
            <Users className="size-6" />
          </div>
        </div>
      </div>

      {/* Recent Orders Section */}
      <div className="bg-navy rounded-xl border border-gold/15 p-6">
        <h2 className="font-serif text-xl font-bold text-cream mb-4">Recent Orders</h2>
        
        {recentOrders.length === 0 ? (
          <div className="text-center py-12 text-cream/40">
            <ShoppingBag className="size-12 mx-auto mb-3 opacity-20" />
            <p className="text-sm">No orders placed yet.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-cream/80 border-collapse">
              <thead>
                <tr className="border-b border-gold/10 text-xs font-bold uppercase tracking-wider text-cream/50">
                  <th className="py-3 px-4">Customer</th>
                  <th className="py-3 px-4">Product</th>
                  <th className="py-3 px-4 text-center">Qty / Weight</th>
                  <th className="py-3 px-4">Total</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gold/5">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-white/5 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="font-medium text-cream">{order.customerName}</div>
                      <div className="text-xs text-cream/50">{order.customerEmail}</div>
                    </td>
                    <td className="py-3.5 px-4 font-medium">{order.productName}</td>
                    <td className="py-3.5 px-4 text-center">
                      {order.quantity} × {order.weight}
                    </td>
                    <td className="py-3.5 px-4 font-serif text-gold">₹{order.totalPrice}</td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                          order.status === 'Delivered'
                            ? 'bg-green-500/10 text-green-400'
                            : order.status === 'Shipped'
                            ? 'bg-blue-500/10 text-blue-400'
                            : 'bg-yellow-500/10 text-yellow-400'
                        }`}
                      >
                        {order.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right text-xs text-cream/50">
                      {new Date(order.createdAt).toLocaleDateString(undefined, {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
