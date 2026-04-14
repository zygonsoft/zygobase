export default function Footer(){
  return (
    <footer className="py-10 bg-white border-t border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-6 items-center">
        <div className="text-sm text-slate-600">© {new Date().getFullYear()} Zycube. All rights reserved.</div>
        <div className="flex md:justify-end text-sm text-slate-600 gap-6">
          <a href="/services" className="hover:text-slate-900">Services</a>
          <a href="/pricing" className="hover:text-slate-900">Pricing</a>
          <a href="/contact" className="hover:text-slate-900">Contact</a>
        </div>
      </div>
    </footer>
  )
}
