import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import FeatureCard from '@/components/FeatureCard'
import { ShieldCheck, Cpu, Cloud, Database, Lock, Rocket } from 'lucide-react'

export default function ServicesPage(){
  return (
    <div>
      <Navbar/>
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 grid gap-8">
        <h1 className="text-3xl font-bold text-slate-900">Services</h1>
        <p className="text-slate-700 max-w-3xl">
          From 24x7 monitoring to cross-platform migrations, Zycube keeps your data layer fast, secure, and resilient.
        </p>
        <div className="grid md:grid-cols-3 gap-5">
          <FeatureCard Icon={ShieldCheck} title="24x7 Monitoring & Support" desc="Proactive incident response, alert tuning, patching, runbooks."/>
          <FeatureCard Icon={Cpu} title="Performance Tuning" desc="Query optimization, indexing, workload & capacity planning."/>
          <FeatureCard Icon={Cloud} title="HA/DR & Cloud Migrations" desc="RAC/Data Guard, AlwaysOn, replicas, sharding; OCI/AWS/Azure/RDS/Atlas."/>
          <FeatureCard Icon={Database} title="Backup & Recovery" desc="Automated validated backups, PITR testing, immutable storage."/>
          <FeatureCard Icon={Lock} title="Security & Compliance" desc="Hardening, patching, least-privilege, vulnerability fixes, auditing."/>
          <FeatureCard Icon={Rocket} title="Modernization" desc="Move to managed services, right-size instances, cut infra costs."/>
        </div>
      </main>
      <Footer/>
    </div>
  )
}
