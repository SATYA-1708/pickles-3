'use client'

import { useActionState } from 'react'
import Image from 'next/image'
import { loginAction } from '../actions'
import { Lock, User, AlertCircle } from 'lucide-react'

export default function LoginPage() {
  const [state, formAction, isPending] = useActionState(loginAction, null)

  return (
    <div className="w-full max-w-md bg-navy/90 backdrop-blur-md p-8 border border-gold/15 shadow-luxe rounded-xl">
      <div className="flex flex-col items-center mb-8">
        <Image
          src="/indiebrine-logo.jpeg"
          alt="Indiebrine Logo"
          width={64}
          height={64}
          className="rounded-full object-cover ring-2 ring-gold/40 mb-3"
          priority
        />
        <h1 className="font-serif text-2xl font-bold tracking-wide text-cream">Admin Login</h1>
        <p className="text-xs text-gold/80 tracking-widest uppercase mt-1">INDIEBRINE</p>
      </div>

      <form action={formAction} className="space-y-5">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-cream/70 mb-2">
            Username
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-cream/40">
              <User className="size-4" />
            </span>
            <input
              type="text"
              name="username"
              required
              className="w-full pl-10 pr-4 py-3 bg-[#0a0f1d] border border-gold/10 rounded-lg text-sm text-cream placeholder-cream/30 focus:outline-none focus:border-gold/50 transition-colors"
              placeholder="Enter username"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-cream/70 mb-2">
            Password
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-cream/40">
              <Lock className="size-4" />
            </span>
            <input
              type="password"
              name="password"
              required
              className="w-full pl-10 pr-4 py-3 bg-[#0a0f1d] border border-gold/10 rounded-lg text-sm text-cream placeholder-cream/30 focus:outline-none focus:border-gold/50 transition-colors"
              placeholder="Enter password"
            />
          </div>
        </div>

        {state?.error && (
          <div className="flex items-center gap-2 text-xs bg-red-950/40 text-red-300 p-3 rounded-lg border border-red-500/20">
            <AlertCircle className="size-4 shrink-0" />
            <span>{state.error}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={isPending}
          className="w-full mt-4 bg-gold hover:bg-[#cda62f] disabled:bg-gold/40 text-navy font-bold py-3.5 rounded-lg text-xs uppercase tracking-widest transition-all cursor-pointer shadow-md shadow-gold/10"
        >
          {isPending ? 'Signing In...' : 'Sign In'}
        </button>
      </form>
    </div>
  )
}
