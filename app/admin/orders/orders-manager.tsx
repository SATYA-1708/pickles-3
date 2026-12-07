'use client'

import { useState, useTransition } from 'react'
import { Search, Trash2, ShieldAlert, ChevronDown, MapPin } from 'lucide-react'
import { updateOrderStatusAction, deleteOrderAction } from '../actions'

type Order = {
  id: string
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
  status: string
  createdAt: Date
}

export default function OrdersManager({ initialOrders }: { initialOrders: Order[] }) {
  const [orders, setOrders] = useState<Order[]>(initialOrders)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [isPending, startTransition] = useTransition()

  const filteredOrders = orders.filter((o) => {
    const matchesSearch =
      o.customerName.toLowerCase().includes(search.toLowerCase()) ||
      o.customerEmail.toLowerCase().includes(search.toLowerCase()) ||
      o.productName.toLowerCase().includes(search.toLowerCase())
      
    const matchesStatus = statusFilter === 'All' || o.status === statusFilter

    return matchesSearch && matchesStatus
  })

  const handleStatusChange = (id: string, newStatus: string) => {
    startTransition(async () => {
      try {
        await updateOrderStatusAction(id, newStatus)
        setOrders((prev) =>
          prev.map((o) => (o.id === id ? { ...o, status: newStatus } : o))
        )
      } catch (err: any) {
        alert(err.message || 'Failed to update order status')
      }
    })
  }

  const handleDelete = (id: string) => {
    if (!confirm('Are you sure you want to delete this order record?')) return

    startTransition(async () => {
      try {
        await deleteOrderAction(id)
        setOrders((prev) => prev.filter((o) => o.id !== id))
      } catch (err: any) {
        alert(err.message || 'Failed to delete order')
      }
    })
  }

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div>
        <h1 className="font-serif text-3xl font-bold text-cream">Customer Orders</h1>
        <p className="text-sm text-cream/60">Fulfill, monitor, or update shipping status for customer orders.</p>
      </div>

      {/* Filter Options */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        {/* Status Filters */}
        <div className="flex flex-wrap gap-2">
          {['All', 'Pending', 'Shipped', 'Delivered'].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                statusFilter === status
                  ? 'bg-gold text-navy shadow-md shadow-gold/10'
                  : 'bg-navy hover:bg-white/5 text-cream/70 border border-gold/10'
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative max-w-sm w-full">
          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-cream/40">
            <Search className="size-4" />
          </span>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-navy border border-gold/10 rounded-lg text-sm text-cream placeholder-cream/30 focus:outline-none focus:border-gold/50 transition-colors"
            placeholder="Search orders..."
          />
        </div>
      </div>

      {/* Table Container */}
      <div className="bg-navy rounded-xl border border-gold/15 p-6">
        {filteredOrders.length === 0 ? (
          <div className="text-center py-16 text-cream/40">
            <ShieldAlert className="size-12 mx-auto mb-3 opacity-20" />
            <p className="text-sm">No orders found.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-cream/80 border-collapse">
              <thead>
                <tr className="border-b border-gold/10 text-xs font-bold uppercase tracking-wider text-cream/50">
                  <th className="py-3 px-4">Order Details</th>
                  <th className="py-3 px-4">Delivery Address</th>
                  <th className="py-3 px-4">Product Details</th>
                  <th className="py-3 px-4">Total Price</th>
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gold/5">
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-white/5 transition-colors">
                    {/* Customer */}
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-cream">{order.customerName}</div>
                      <div className="text-xs text-cream/50">{order.customerEmail}</div>
                      <div className="text-xs text-cream/40">{order.customerPhone}</div>
                    </td>

                    {/* Address */}
                    <td className="py-3.5 px-4 max-w-[200px]">
                      {order.addressLine ? (
                        <>
                          <div className="text-xs text-cream/80 line-clamp-2">{order.addressLine}</div>
                          <div className="text-xs text-cream/50 mt-0.5">
                            {order.city}{order.state ? `, ${order.state}` : ''} {order.pincode}
                          </div>
                          {order.latitude && order.longitude && (
                            <a
                              href={`https://www.google.com/maps?q=${order.latitude},${order.longitude}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[10px] text-gold hover:underline mt-1"
                            >
                              <MapPin className="size-3" />
                              View on map
                            </a>
                          )}
                        </>
                      ) : (
                        <span className="text-xs text-cream/30 italic">No address</span>
                      )}
                    </td>

                    {/* Product */}
                    <td className="py-3.5 px-4">
                      <div className="font-medium text-cream">{order.productName}</div>
                      <div className="text-xs text-cream/50">
                        {order.weight} • Qty: {order.quantity}
                      </div>
                    </td>

                    {/* Total */}
                    <td className="py-3.5 px-4 font-serif text-gold font-bold">
                      ₹{order.totalPrice}
                    </td>

                    {/* Date */}
                    <td className="py-3.5 px-4 text-xs text-cream/50">
                      {new Date(order.createdAt).toLocaleDateString(undefined, {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </td>

                    {/* Status Dropdown */}
                    <td className="py-3.5 px-4">
                      <div className="relative inline-block">
                        <select
                          disabled={isPending}
                          value={order.status}
                          onChange={(e) => handleStatusChange(order.id, e.target.value)}
                          className={`appearance-none pl-3 pr-8 py-1 rounded-full text-xs font-semibold cursor-pointer border border-gold/10 focus:outline-none focus:border-gold/30 bg-[#0a0f1d] ${
                            order.status === 'Delivered'
                              ? 'text-green-400'
                              : order.status === 'Shipped'
                              ? 'text-blue-400'
                              : 'text-yellow-400'
                          }`}
                        >
                          <option value="Pending">Pending</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Delivered">Delivered</option>
                        </select>
                        <ChevronDown className="size-3 text-cream/40 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                    </td>

                    {/* Delete */}
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => handleDelete(order.id)}
                        disabled={isPending}
                        className="p-2 hover:text-red-400 text-cream/70 hover:bg-red-950/10 rounded-lg transition-colors cursor-pointer"
                        title="Delete Order Record"
                      >
                        <Trash2 className="size-4" />
                      </button>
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
