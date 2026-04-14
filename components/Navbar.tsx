'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-white/80 border-b border-slate-200">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-xl bg-slate-900 text-white grid place-items-center font-bold">Z</div>
          <span className="font-semibold tracking-tight">ZYGOBASE</span>
        </div>

        <ul className="hidden md:flex items-center gap-6 text-sm">
          <li><Link href="/">Home</Link></li>
          <li><Link href="/services">Services</Link></li>
          <li><Link href="/pricing">Pricing</Link></li>
          <li><Link href="/contact">Contact</Link></li>
        </ul>

        <Link
          href="/contact"
          className="inline-flex items-center rounded-2xl bg-slate-900 text-white px-4 py-2 text-sm shadow-sm hover:bg-slate-800 transition"
        >
          Get a Quote <ArrowRight className="ml-2 h-4 w-4" />
        </Link>
      </nav>
    </header>
  )
}
