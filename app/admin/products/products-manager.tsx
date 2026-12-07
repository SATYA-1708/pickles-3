'use client'

import { useState, useTransition } from 'react'
import Image from 'next/image'
import { Plus, Search, Edit2, Trash2, X, AlertCircle } from 'lucide-react'
import { createProductAction, updateProductAction, deleteProductAction } from '../actions'

type Product = {
  id: string
  name: string
  tagline: string
  image: string
  rating: number
  reviews: number
  mrp: number
  price: number
  weights: string[]
  bestseller: boolean
}

export default function ProductsManager({ initialProducts }: { initialProducts: Product[] }) {
  const [products, setProducts] = useState(initialProducts)
  const [search, setSearch] = useState('')
  const [isPending, startTransition] = useTransition()
  
  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  
  // Form states
  const [formData, setFormData] = useState({
    name: '',
    tagline: '',
    image: '',
    price: '',
    mrp: '',
    weights: '250g, 500g, 1kg',
    bestseller: false,
  })
  
  const [error, setError] = useState('')

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.tagline.toLowerCase().includes(search.toLowerCase())
  )

  const openAddModal = () => {
    setEditingProduct(null)
    setFormData({
      name: '',
      tagline: '',
      image: '',
      price: '',
      mrp: '',
      weights: '250g, 500g, 1kg',
      bestseller: false,
    })
    setError('')
    setIsModalOpen(true)
  }

  const openEditModal = (product: Product) => {
    setEditingProduct(product)
    setFormData({
      name: product.name,
      tagline: product.tagline,
      image: product.image,
      price: product.price.toString(),
      mrp: product.mrp.toString(),
      weights: product.weights.join(', '),
      bestseller: product.bestseller,
    })
    setError('')
    setIsModalOpen(true)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    const priceNum = parseFloat(formData.price)
    const mrpNum = parseFloat(formData.mrp)

    if (isNaN(priceNum) || isNaN(mrpNum)) {
      setError('Price and MRP must be valid numbers')
      return
    }

    startTransition(async () => {
      try {
        if (editingProduct) {
          // Update
          await updateProductAction(editingProduct.id, {
            name: formData.name,
            tagline: formData.tagline,
            price: priceNum,
            mrp: mrpNum,
            bestseller: formData.bestseller,
            image: formData.image,
            weights: formData.weights,
          })
          
          setProducts((prev) =>
            prev.map((p) =>
              p.id === editingProduct.id
                ? {
                    ...p,
                    name: formData.name,
                    tagline: formData.tagline,
                    price: priceNum,
                    mrp: mrpNum,
                    bestseller: formData.bestseller,
                    image: formData.image,
                    weights: formData.weights.split(',').map((w) => w.trim()),
                  }
                : p
            )
          )
        } else {
          // Create
          const result = await createProductAction({
            name: formData.name,
            tagline: formData.tagline,
            price: priceNum,
            mrp: mrpNum,
            bestseller: formData.bestseller,
            image: formData.image,
            weights: formData.weights,
          })

          // Since uuid is created on server, we can refresh the page or simulate.
          // In dynamic routes Next.js updates the UI. To make it instant on client:
          window.location.reload()
        }
        setIsModalOpen(false)
      } catch (err: any) {
        setError(err.message || 'Something went wrong')
      }
    })
  }

  const handleDelete = (id: string) => {
    if (!confirm('Are you sure you want to delete this product?')) return

    startTransition(async () => {
      try {
        await deleteProductAction(id)
        setProducts((prev) => prev.filter((p) => p.id !== id))
      } catch (err: any) {
        alert(err.message || 'Failed to delete product')
      }
    })
  }

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-serif text-3xl font-bold text-cream">Products Catalog</h1>
          <p className="text-sm text-cream/60">Create, edit, or remove your marketplace products.</p>
        </div>
        <button
          onClick={openAddModal}
          className="inline-flex items-center justify-center gap-2 bg-gold hover:bg-[#cda62f] text-navy font-bold px-4 py-3 rounded-lg text-xs uppercase tracking-widest transition-all cursor-pointer shadow-md shadow-gold/10"
        >
          <Plus className="size-4" />
          Add Product
        </button>
      </div>

      {/* Filter and Table Container */}
      <div className="bg-navy rounded-xl border border-gold/15 p-6 space-y-4">
        {/* Search */}
        <div className="relative max-w-md">
          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-cream/40">
            <Search className="size-4" />
          </span>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-[#0a0f1d] border border-gold/10 rounded-lg text-sm text-cream placeholder-cream/30 focus:outline-none focus:border-gold/50 transition-colors"
            placeholder="Search products..."
          />
        </div>

        {/* Product Table */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-12 text-cream/40">
            <AlertCircle className="size-12 mx-auto mb-3 opacity-20" />
            <p className="text-sm">No products found matching your search.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-cream/80 border-collapse">
              <thead>
                <tr className="border-b border-gold/10 text-xs font-bold uppercase tracking-wider text-cream/50">
                  <th className="py-3 px-4 w-16">Image</th>
                  <th className="py-3 px-4">Name</th>
                  <th className="py-3 px-4">Prices</th>
                  <th className="py-3 px-4">Weights</th>
                  <th className="py-3 px-4 text-center">Bestseller</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gold/5">
                {filteredProducts.map((p) => (
                  <tr key={p.id} className="hover:bg-white/5 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="relative size-12 bg-white/5 border border-gold/10 rounded overflow-hidden flex items-center justify-center">
                        <Image
                          src={p.image || '/placeholder.svg'}
                          alt={p.name}
                          fill
                          sizes="48px"
                          className="object-contain p-1"
                        />
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-cream">{p.name}</div>
                      <div className="text-xs text-cream/50 italic max-w-md truncate">{p.tagline}</div>
                    </td>
                    <td className="py-3.5 px-4 font-medium">
                      <div className="text-gold">Price: ₹{p.price}</div>
                      <div className="text-xs text-cream/40 line-through">MRP: ₹{p.mrp}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex flex-wrap gap-1">
                        {p.weights.map((w) => (
                          <span
                            key={w}
                            className="text-[10px] font-medium bg-[#0a0f1d] px-2 py-0.5 rounded border border-gold/10 text-cream/70"
                          >
                            {w}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      {p.bestseller ? (
                        <span className="inline-flex px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-gold/15 text-gold border border-gold/20">
                          Yes
                        </span>
                      ) : (
                        <span className="text-[10px] text-cream/40">No</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => openEditModal(p)}
                          className="p-2 hover:text-gold text-cream/70 hover:bg-white/5 rounded-lg transition-colors cursor-pointer"
                          title="Edit Product"
                        >
                          <Edit2 className="size-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(p.id)}
                          className="p-2 hover:text-red-400 text-cream/70 hover:bg-red-950/10 rounded-lg transition-colors cursor-pointer"
                          title="Delete Product"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-navy/80 backdrop-blur-sm"
            onClick={() => setIsModalOpen(false)}
          />
          <div className="relative w-full max-w-lg bg-navy p-6 border border-gold/15 shadow-luxe rounded-xl overflow-y-auto max-h-[90vh]">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-gold/10 pb-4 mb-4">
              <h2 className="font-serif text-xl font-bold text-cream">
                {editingProduct ? 'Edit Product' : 'Add New Product'}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-cream/50 hover:text-gold transition-colors cursor-pointer"
              >
                <X className="size-5" />
              </button>
            </div>

            {/* Modal Content */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-cream/70 mb-2">
                  Product Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2.5 bg-[#0a0f1d] border border-gold/10 rounded-lg text-sm text-cream placeholder-cream/30 focus:outline-none focus:border-gold/50"
                  placeholder="e.g. Alphonso Mango Pickle"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-cream/70 mb-2">
                  Tagline
                </label>
                <input
                  type="text"
                  required
                  value={formData.tagline}
                  onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                  className="w-full px-4 py-2.5 bg-[#0a0f1d] border border-gold/10 rounded-lg text-sm text-cream placeholder-cream/30 focus:outline-none focus:border-gold/50"
                  placeholder="e.g. Sun-ripened mangoes cured in cold-pressed mustard oil"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-cream/70 mb-2">
                    Selling Price (₹)
                  </label>
                  <input
                    type="number"
                    required
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="w-full px-4 py-2.5 bg-[#0a0f1d] border border-gold/10 rounded-lg text-sm text-cream placeholder-cream/30 focus:outline-none focus:border-gold/50"
                    placeholder="379"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-cream/70 mb-2">
                    MRP (₹)
                  </label>
                  <input
                    type="number"
                    required
                    value={formData.mrp}
                    onChange={(e) => setFormData({ ...formData, mrp: e.target.value })}
                    className="w-full px-4 py-2.5 bg-[#0a0f1d] border border-gold/10 rounded-lg text-sm text-cream placeholder-cream/30 focus:outline-none focus:border-gold/50"
                    placeholder="499"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-cream/70 mb-2">
                  Image Path / URL
                </label>
                <input
                  type="text"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  className="w-full px-4 py-2.5 bg-[#0a0f1d] border border-gold/10 rounded-lg text-sm text-cream placeholder-cream/30 focus:outline-none focus:border-gold/50"
                  placeholder="e.g. /product-mango.png"
                />
                <p className="text-[10px] text-cream/40 mt-1">
                  Leave blank to use default placeholder, or specify a path like `/product-mango.png`.
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-cream/70 mb-2">
                  Weights (Comma Separated)
                </label>
                <input
                  type="text"
                  required
                  value={formData.weights}
                  onChange={(e) => setFormData({ ...formData, weights: e.target.value })}
                  className="w-full px-4 py-2.5 bg-[#0a0f1d] border border-gold/10 rounded-lg text-sm text-cream placeholder-cream/30 focus:outline-none focus:border-gold/50"
                  placeholder="e.g. 250g, 500g, 1kg"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="bestseller"
                  checked={formData.bestseller}
                  onChange={(e) => setFormData({ ...formData, bestseller: e.target.checked })}
                  className="size-4 bg-[#0a0f1d] border border-gold/10 rounded text-gold focus:ring-0 focus:ring-offset-0 accent-gold cursor-pointer"
                />
                <label
                  htmlFor="bestseller"
                  className="text-sm font-medium text-cream/80 cursor-pointer select-none"
                >
                  Feature as Bestseller
                </label>
              </div>

              {error && (
                <div className="flex items-center gap-2 text-xs bg-red-950/40 text-red-300 p-3 rounded-lg border border-red-500/20">
                  <AlertCircle className="size-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {/* Submit Buttons */}
              <div className="flex justify-end gap-3 pt-4 border-t border-gold/10">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-cream/60 hover:text-cream transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isPending}
                  className="bg-gold hover:bg-[#cda62f] disabled:bg-gold/40 text-navy font-bold px-6 py-2.5 rounded-lg text-xs uppercase tracking-widest transition-all cursor-pointer"
                >
                  {isPending ? 'Saving...' : 'Save Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
