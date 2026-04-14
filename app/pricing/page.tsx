import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PlanCard from '@/components/PlanCard'

export default function PricingPage(){
  return (
    <div>
      <Navbar/>
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 grid gap-8">
        <h1 className="text-3xl font-bold text-slate-900">Plans & Pricing</h1>
        <p className="text-slate-700 max-w-3xl">Choose a package that fits your workload. Scale up or down at any time.</p>
        <div className="grid md:grid-cols-2 gap-6">
          <PlanCard name="Standard" hours="10 hrs / week" rate="$25/hr" monthly="$1,000" ideal="SMBs with lighter DBA needs" bullets={["24x7 monitoring & alerts","Monthly health checks","Backup & patch cadences"]} />
          <PlanCard name="Extended" hours="20 hrs / week" rate="$35/hr" monthly="$2,800" ideal="Mid-sized businesses with heavier DBA workloads" bullets={["Dedicated DBA time blocks","Advanced performance tuning","HA/DR runbooks & tests"]} />
        </div>
      </main>
      <Footer/>
    </div>
  )
}
