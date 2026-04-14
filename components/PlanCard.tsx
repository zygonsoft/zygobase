import Link from 'next/link'
import { CheckCircle2, ArrowRight } from 'lucide-react'

export default function PlanCard({ name, hours, rate, monthly, ideal, bullets }:{name:string, hours:string, rate:string, monthly:string, ideal:string, bullets:string[]}){
  return (
    <div className="card p-6 shadow-sm flex flex-col">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">{name}</h3>
        <span className="text-xs rounded-full bg-slate-100 px-3 py-1 border border-slate-200">{hours}</span>
      </div>
      <div className="mt-3 text-3xl font-extrabold text-slate-900">{rate}</div>
      <div className="text-xs text-slate-500">~ {monthly} / month</div>
      <div className="mt-2 text-sm text-slate-700">{ideal}</div>
      <ul className="mt-4 grid gap-2 text-sm text-slate-700">
        {bullets.map((b, i) => (
          <li key={i} className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4"/> {b}</li>
        ))}
      </ul>
      <Link href="/contact" className="mt-5 inline-flex items-center justify-center rounded-2xl bg-slate-900 text-white px-5 py-3 text-sm shadow hover:bg-slate-800">
        Choose {name} <ArrowRight className="ml-2 h-4 w-4"/>
      </Link>
    </div>
  )
}
