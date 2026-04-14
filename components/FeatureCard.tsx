import { LucideIcon } from 'lucide-react'

export default function FeatureCard({ Icon, title, desc }:{ Icon: LucideIcon, title:string, desc:string }){
  return (
    <div className="card p-5 hover:shadow transition">
      <div className="flex items-center gap-2">
        <div className="h-9 w-9 rounded-xl bg-slate-900 text-white grid place-items-center"><Icon className="h-5 w-5"/></div>
        <h3 className="font-semibold">{title}</h3>
      </div>
      <p className="mt-2 text-sm text-slate-700">{desc}</p>
    </div>
  )
}
