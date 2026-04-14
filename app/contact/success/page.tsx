import Link from 'next/link'

export default function SuccessPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-yellow-100">
      <div className="bg-white p-8 rounded-2xl shadow text-center max-w-md">
        <h1 className="text-2xl font-bold mb-4 text-green-600">
          Successfully Sent!
        </h1>
        <p className="text-gray-700 mb-6">
          Team will contact you shortly.
        </p>
        <Link
          href="/"
          className="bg-slate-900 text-white px-6 py-2 rounded-full"
        >
          Back to Home
        </Link>
      </div>
    </div>
  )
}