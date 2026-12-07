import Link from 'next/link'
import Image from 'next/image'
import { getSession } from '@/lib/auth'
import { logoutAction } from './actions'
import { LayoutDashboard, ShoppingCart, Tag, Home, LogOut } from 'lucide-react'

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await getSession()

  // If not logged in, just render children (useful for the login page)
  if (!session) {
    return (
      <div className="min-h-screen bg-navy text-cream flex items-center justify-center p-4">
        {children}
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#0a0f1d] text-cream flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-navy border-b md:border-b-0 md:border-r border-gold/15 flex flex-col justify-between shrink-0">
        <div>
          {/* Header/Logo */}
          <div className="p-6 border-b border-gold/15 flex items-center gap-3">
            <Image
              src="/indiebrine-logo.jpeg"
              alt="Indiebrine Admin"
              width={40}
              height={40}
              className="rounded-full object-cover ring-1 ring-gold/40"
            />
            <div>
              <span className="font-serif text-sm font-bold tracking-tight text-cream block">INDIEBRINE</span>
              <span className="text-[8px] tracking-[0.2em] text-gold/80 uppercase block">Admin Panel</span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-2">
            <Link
              href="/admin/dashboard"
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-cream/80 hover:text-gold hover:bg-white/5 transition-all text-sm font-medium"
            >
              <LayoutDashboard className="size-4 text-gold" />
              Overview
            </Link>
            <Link
              href="/admin/products"
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-cream/80 hover:text-gold hover:bg-white/5 transition-all text-sm font-medium"
            >
              <Tag className="size-4 text-gold" />
              Products
            </Link>
            <Link
              href="/admin/orders"
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-cream/80 hover:text-gold hover:bg-white/5 transition-all text-sm font-medium"
            >
              <ShoppingCart className="size-4 text-gold" />
              Orders
            </Link>
            <Link
              href="/"
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-cream/80 hover:text-gold hover:bg-white/5 transition-all text-sm font-medium"
            >
              <Home className="size-4 text-gold" />
              View Storefront
            </Link>
          </nav>
        </div>

        {/* Footer Info / Logout */}
        <div className="p-4 border-t border-gold/15">
          <div className="flex items-center justify-between mb-4 px-2">
            <div className="text-xs">
              <p className="text-cream/50">Logged in as</p>
              <p className="font-bold text-gold">{session.username}</p>
            </div>
          </div>
          <form action={logoutAction}>
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-red-950/40 text-red-300 hover:bg-red-950/70 hover:text-white transition-all text-xs font-semibold border border-red-500/20 cursor-pointer"
            >
              <LogOut className="size-4" />
              Sign Out
            </button>
          </form>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto w-full">
        {children}
      </main>
    </div>
  )
}
