'use client'

import { useState } from 'react'
import Navbar from '@/components/Navbar'

export default function ContactPage() {
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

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
    setLoading(true)

    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })

    const data = await res.json()

    if (data.success) {
      setSuccess(true)
      setForm({
        name: '',
        email: '',
        phone: '',
        stack: '',
        message: '',
      })
    }

    setLoading(false)
  }

  return (
    <>
      <Navbar />

      <main className="bg-yellow-100 min-h-screen py-12">
        <section className="mx-auto max-w-7xl px-6">

          <div className="mb-10">
            <p className="text-slate-800 text-sm">
              Describe your technology stack and goals—our consultants will respond promptly.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

            {/* LEFT FORM */}
            <div className="lg:col-span-2 bg-gray-50 rounded-2xl shadow p-8">

              <div className="mb-6">
                <label className="block text-sm font-semibold mb-2">Name</label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full rounded-xl border px-4 py-3"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">Email</label>
                  <input
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border px-4 py-3"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Phone / WhatsApp
                  </label>
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91-XXXXXXXXXX"
                    className="w-full rounded-xl border px-4 py-3"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-semibold mb-2">
                  Your Database Stack
                </label>
                <input
                  name="stack"
                  value={form.stack}
                  onChange={handleChange}
                  placeholder="Oracle, SQL Server, PostgreSQL..."
                  className="w-full rounded-xl border px-4 py-3"
                />
              </div>

              <div className="mb-8">
                <label className="block text-sm font-semibold mb-2">
                  What do you need help with?
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Monitoring, HA/DR, performance..."
                  className="w-full rounded-xl border px-4 py-4 h-40"
                />
              </div>

              <button
                onClick={handleSubmit}
                disabled={loading}
                className="w-full bg-slate-900 text-white py-4 rounded-full font-semibold hover:bg-slate-800 transition"
              >
                {loading ? 'Sending...' : 'Send Inquiry'}
              </button>

              {success && (
                <p className="text-green-600 mt-4">
                  Message sent successfully!
                </p>
              )}
            </div>

            {/* RIGHT INFO CARD */}
            <div className="bg-white rounded-2xl shadow p-8 h-fit">
              <h2 className="text-2xl font-bold mb-6">ZYGOBASE</h2>

           

              <p>
                <span className="font-semibold">Website:</span>{' '}
                <a
                  href="https://www.zygobase.com"
                  target="_blank"
                  className="underline"
                >
                  www.zygobase.com
                </a>
              </p>
            </div>

          </div>
        </section>
      </main>
    </>
  )
}
