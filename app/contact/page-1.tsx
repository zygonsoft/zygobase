'use client'

import { useState } from 'react'
import Navbar from '@/components/Navbar'

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    stack: '',
    message: '',
  })

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async () => {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })

    if (res.ok) {
      alert('Message sent successfully!')
      setForm({
        name: '',
        email: '',
        phone: '',
        stack: '',
        message: '',
      })
    } else {
      alert('Failed to send message.')
    }
  }

  return (
    <>
      <Navbar />

      <main className="bg-yellow-100">
        <section className="mx-auto max-w-7xl px-6 lg:px-8 py-6">

          <div className="mb-6">
            <h1 className="text-3xl font-bold text-slate-900 mb-2">
              Contact Us
            </h1>
            <p className="text-slate-700 max-w-2xl text-sm">
              Describe your technology stack and goals—our consultants will respond promptly.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

            <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow">

              <input name="name" value={form.name} onChange={handleChange}
                placeholder="Your name"
                className="w-full rounded-xl border px-4 py-2.5 mb-4" />

              <input name="email" value={form.email} onChange={handleChange}
                placeholder="you@company.com"
                className="w-full rounded-xl border px-4 py-2.5 mb-4" />

              <input name="phone" value={form.phone} onChange={handleChange}
                placeholder="+91-XXXXXXXXXX"
                className="w-full rounded-xl border px-4 py-2.5 mb-4" />

              <input name="stack" value={form.stack} onChange={handleChange}
                placeholder="Your Database Stack"
                className="w-full rounded-xl border px-4 py-2.5 mb-4" />

              <textarea name="message" value={form.message} onChange={handleChange}
                placeholder="How can we help?"
                className="w-full rounded-xl border px-4 py-2.5 h-28 mb-4" />

              <button
                onClick={handleSubmit}
                className="w-full bg-slate-900 text-white py-3 rounded-full font-medium"
              >
                Send Inquiry
              </button>

            </div>

            <div className="bg-white rounded-2xl p-6 shadow h-fit">
              <h2 className="text-lg font-semibold mb-3">ZYGOBASE</h2>
              <p className="text-sm mb-1">Email: info@zygobase.com</p>
              <p className="text-sm">Website: www.zygobase.com</p>
            </div>
            
          </div>
        </section>
      </main>
    </>
  )
}
