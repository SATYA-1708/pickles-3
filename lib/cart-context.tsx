'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'

export type CartItem = {
  id: string
  name: string
  image: string
  price: number
  weight: string
  quantity: number
}

type CartContextType = {
  cart: CartItem[]
  addToCart: (item: Omit<CartItem, 'quantity'>) => void
  removeFromCart: (id: string, weight: string) => void
  updateQuantity: (id: string, weight: string, quantity: number) => void
  clearCart: () => void
  cartCount: number
  cartTotal: number
  cartOpen: boolean
  setCartOpen: (open: boolean) => void
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([])
  const [cartOpen, setCartOpen] = useState(false)

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('indiebrine_cart')
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart))
      } catch (e) {
        console.error('Error loading cart from storage:', e)
      }
    }
  }, [])

  // Save cart changes
  const saveCart = (newCart: CartItem[]) => {
    setCart(newCart)
    localStorage.setItem('indiebrine_cart', JSON.stringify(newCart))
  }

  const addToCart = (newItem: Omit<CartItem, 'quantity'>) => {
    const existingIndex = cart.findIndex(
      (item) => item.id === newItem.id && item.weight === newItem.weight
    )

    if (existingIndex > -1) {
      const updated = [...cart]
      updated[existingIndex].quantity += 1
      saveCart(updated)
    } else {
      saveCart([...cart, { ...newItem, quantity: 1 }])
    }
    
    // Automatically open the cart drawer when an item is added
    setCartOpen(true)
  }

  const removeFromCart = (id: string, weight: string) => {
    const updated = cart.filter((item) => !(item.id === id && item.weight === weight))
    saveCart(updated)
  }

  const updateQuantity = (id: string, weight: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id, weight)
      return
    }
    const updated = cart.map((item) =>
      item.id === id && item.weight === weight ? { ...item, quantity } : item
    )
    saveCart(updated)
  }

  const clearCart = () => {
    saveCart([])
  }

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal,
        cartOpen,
        setCartOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}
