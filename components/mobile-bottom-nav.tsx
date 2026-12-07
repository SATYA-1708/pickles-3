'use client'

import { Home, LayoutGrid, ShoppingCart, Heart, User } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useCart } from '@/lib/cart-context'

export function MobileBottomNav() {
  const { cartCount, setCartOpen } = useCart()

  const items = [
    { icon: Home, label: 'Home', href: '#top', active: true },
    { icon: LayoutGrid, label: 'Shop', href: '#categories' },
    {
      icon: ShoppingCart,
      label: 'Cart',
      href: '#',
      badge: cartCount,
      onClick: (e: React.MouseEvent) => {
        e.preventDefault()
        setCartOpen(true)
      },
    },
    { icon: Heart, label: 'Wishlist', href: '#best-sellers' },
    { icon: User, label: 'Account', href: '#' },
  ]

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 lg:hidden">
      <div className="flex items-center justify-around bg-[#0a0e1a] border-t border-white/5 px-2 py-3 shadow-2xl">
        {items.map((item) => (
          <a
            key={item.label}
            href={item.href}
            onClick={item.onClick}
            className={cn(
              'relative flex flex-1 flex-col items-center gap-1 text-[10px] font-medium transition-colors',
              item.active ? 'text-gold' : 'text-white/60 hover:text-white',
            )}
          >
            <span className="relative">
              <item.icon className="size-6" strokeWidth={1.5} />
              {!!item.badge && item.badge > 0 && (
                <span className="absolute -right-2 -top-1.5 flex size-4 items-center justify-center rounded-full bg-gold text-[9px] font-bold text-navy">
                  {item.badge}
                </span>
              )}
            </span>
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  )
}
