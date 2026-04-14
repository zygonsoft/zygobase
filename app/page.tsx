'use client';
import { motion } from 'framer-motion'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import FeatureCard from '@/components/FeatureCard'
import PlanCard from '@/components/PlanCard'
import { Database, ShieldCheck, Cpu, Cloud, Rocket, Lock, Server, CheckCircle2, Clock, ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function Page(){
  return (
    <div className="min-h-screen w-full">
      <Navbar/>
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{duration:0.6}}>
            <span className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 bg-white border border-slate-200 rounded-full px-3 py-1">
              <Clock className="h-3.5 w-3.5"/> 24x7 Remote DBA for Oracle · SQL Server · PostgreSQL · MongoDB
            </span>
            <h1 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900">
              Keep your databases fast, secure, and always available
            </h1>
            <p className="mt-4 text-slate-600 text-base leading-relaxed">
              ZyGoBase delivers proactive monitoring, HA/DR architecture, performance tuning, and cloud migrations across Oracle, SQL Server, PostgreSQL, and MongoDB.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/pricing" className="rounded-2xl bg-slate-900 text-white px-5 py-3 text-sm shadow hover:bg-slate-800">View Plans</Link>
              <Link href="/services" className="rounded-2xl bg-white text-slate-900 px-5 py-3 text-sm shadow border border-slate-200 hover:bg-slate-50">Explore Services</Link>
            </div>
            <div className="mt-6 flex items-center gap-4 text-xs text-slate-500">
              <CheckCircle2 className="h-4 w-4"/> 18+ years DBA expertise
              <CheckCircle2 className="h-4 w-4"/> Certified Oracle/SQL Server/PostgreSQL/MongoDB
              <CheckCircle2 className="h-4 w-4"/> Global coverage: US · Europe · Middle East
            </div>
          </motion.div>
          <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{duration:0.6, delay:0.1}}>
            <div className="relative card p-6 grid gap-4">
              <div className="grid grid-cols-3 gap-3">
                {[
                  { Icon: Database, label: 'Oracle' },
                  { Icon: Server, label: 'SQL Server' },
                  { Icon: Database, label: 'PostgreSQL' },
                  { Icon: Database, label: 'MongoDB' },
                  { Icon: Cloud, label: 'Cloud DR' },
                  { Icon: Lock, label: 'Security' },
                ].map((item, i) => (
                  <div key={i} className="rounded-2xl border border-slate-200 p-4 text-center flex flex-col items-center gap-2 bg-slate-50">
                    <item.Icon className="h-6 w-6"/>
                    <div className="text-xs font-medium">{item.label}</div>
                  </div>
                ))}
              </div>
              <div className="rounded-2xl bg-slate-900 text-white p-4">
                <div className="text-sm font-semibold">SLA-backed Monitoring</div>
                <div className="text-xs opacity-90">Proactive alerts, automation, and root-cause analysis to keep RTO/RPO in check.</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-[#FFF7BF] border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 text-center">What we do</h2>
          <p className="mt-2 text-center text-slate-600 max-w-3xl mx-auto">
            End-to-end database reliability across on‑prem & cloud. We architect, secure, and optimize so you can focus on your product.
          </p>

          <div className="mt-10 grid md:grid-cols-3 gap-5">
            <FeatureCard Icon={ShieldCheck} title="24x7 Monitoring & Support" desc="Proactive incident response, alert tuning, patching, and runbooks."/>
            <FeatureCard Icon={Cpu} title="Performance Tuning" desc="Query optimization, indexing strategies, workload and capacity planning."/>
            <FeatureCard Icon={Cloud} title="HA/DR & Cloud Migrations" desc="RAC/Data Guard, AlwaysOn, replicas, sharding; OCI/AWS/Azure/RDS/Atlas."/>
          </div>

          <div className="mt-6 grid md:grid-cols-3 gap-5">
            <FeatureCard Icon={Database} title="Backup & Recovery" desc="Automated validated backups, PITR testing, immutable storage."/>
            <FeatureCard Icon={Lock} title="Security & Compliance" desc="Hardening, patching, least-privilege, vulnerability fixes, auditing."/>
            <FeatureCard Icon={Rocket} title="Modernization" desc="Move to managed services, right-size instances, cut infra costs."/>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#FFF7BF]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 text-center">Services & Pricing</h2>
          <p className="mt-2 text-center text-slate-600">Transparent, flexible packages. Scale up or down anytime.</p>

          <div className="mt-10 grid md:grid-cols-2 gap-6">
            <PlanCard
              name="Standard" hours="10 hrs / week" rate="$25/hr" monthly="$1,000" ideal="SMBs with lighter DBA needs"
              bullets={["24x7 monitoring & alerts","Monthly health checks","Backup & patch cadences"]}
            />
            <PlanCard
              name="Extended" hours="20 hrs / week" rate="$35/hr" monthly="$2,800" ideal="Mid-sized businesses with heavier DBA workloads"
              bullets={["Dedicated DBA time blocks","Advanced performance tuning","HA/DR runbooks & tests"]}
            />
          </div>

          <div className="mt-8 text-center text-xs text-slate-500">
            Need a custom scope or dedicated on-call? <a href="/contact" className="underline">Contact us</a> for an enterprise quote.
          </div>
        </div>
      </section>

      <Footer/>
    </div>
  )
}
