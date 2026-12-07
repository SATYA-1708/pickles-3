import Image from 'next/image'
import { Mail, Phone, MapPin } from 'lucide-react'

function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
    </svg>
  )
}
function FacebookIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  )
}
function TwitterIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

const columns = [
  {
    title: 'Shop',
    links: ['Mango Pickle', 'Lemon Pickle', 'Chilli Pickle', 'Garlic Pickle', 'Gift Boxes'],
  },
  {
    title: 'Company',
    links: ['Our Story', 'How It’s Made', 'Sustainability', 'Careers', 'Press'],
  },
  {
    title: 'Support',
    links: ['Track Order', 'Shipping & Returns', 'FAQs', 'Contact Us', 'Bulk Orders'],
  },
]

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-navy-800 pt-16 pb-28 text-cream lg:pb-16">
      <div className="pointer-events-none absolute inset-0 grain opacity-50" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-5">
          {/* brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <Image
                src="/indiebrine-logo.jpeg"
                alt="Indiebrine"
                width={64}
                height={64}
                className="size-14 rounded-full object-cover ring-1 ring-gold/40"
              />
              <div>
                <p className="font-serif text-xl font-bold tracking-tight text-cream">INDIEBRINE</p>
                <p className="text-[8px] tracking-[0.2em] text-gold/80 uppercase">The Essence of India</p>
              </div>
            </div>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-cream/60">
              Handcrafted Indian pickles made from treasured family recipes —
              sun-cured, small-batch and unmistakably authentic.
            </p>
            <div className="mt-6 space-y-2 text-sm text-cream/60">
              <p className="flex items-center gap-3">
                <Mail className="size-4 text-gold" /> hello@indiebrine.com
              </p>
              <p className="flex items-center gap-3">
                <Phone className="size-4 text-gold" /> +91 98765 43210
              </p>
              <p className="flex items-center gap-3">
                <MapPin className="size-4 text-gold" /> Hyderabad, India
              </p>
            </div>
            <div className="mt-6 flex gap-3">
              {[InstagramIcon, FacebookIcon, TwitterIcon].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex size-10 items-center justify-center rounded-full border border-gold/25 text-cream/80 transition-all duration-300 hover:border-gold hover:bg-gold hover:text-navy"
                  aria-label="Social link"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          {/* link columns */}
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="font-serif text-lg text-gold">{col.title}</h4>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-cream/60 transition hover:text-gold"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-gold/15 pt-8 text-xs text-cream/50 sm:flex-row">
          <p>© 2026 QuantTechnologies. All Rights Reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="transition hover:text-gold">Privacy Policy</a>
            <a href="#" className="transition hover:text-gold">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
