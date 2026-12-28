import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import ServicesSection from '../components/ServicesSection';
import SolarWaterPumps from '../components/SolarWaterPumps';
import SolarOffGrid from '../components/SolarOffGrid';
import LeadForm from '../components/LeadForm';

const INSTALLATION_STEPS = [
  {
    step: '01',
    title: 'Site Survey & System Design',
    detail: 'Rooftop shade assessment, electricity bill review, and custom kW sizing for on-grid, off-grid, or hybrid systems.',
  },
  {
    step: '02',
    title: 'Subsidy & DISCOM Approval',
    detail: 'Documentation support for PM Surya Ghar residential subsidy registration and local DISCOM feasibility approval.',
  },
  {
    step: '03',
    title: 'Professional Installation',
    detail: 'Mounting of Tier-1 solar panels, inverter wiring, earthing, lightning protection, and safety testing.',
  },
  {
    step: '04',
    title: 'Net Metering & Commissioning',
    detail: 'Bidirectional net meter synchronization, system handover, and performance monitoring setup.',
  },
];

export default function ServicesPage() {
  return (
    <div className="pt-20 bg-[#0b0d11] min-h-screen text-white">
      <ServicesSection isPageHeader />

      {/* On-Grid vs Off-Grid & Installation Process */}
      <section className="py-16 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6 mb-14">
            <div className="p-6 sm:p-8 rounded-3xl bg-white/[0.04] border border-white/10">
              <h2 className="text-2xl font-bold text-white mb-3">
                On-Grid <span className="text-[#22c55e]">Solar Systems</span>
              </h2>
              <p className="text-gray-300 text-sm leading-relaxed mb-4">
                Ideal for homes and commercial buildings with reliable grid power. Surplus electricity flows back to the grid via net metering, maximizing bill savings and qualifying residential rooftops for the PM Surya Ghar solar scheme.
              </p>
              <div className="flex items-center gap-2 text-sm text-[#22c55e]">
                <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                <span>Lower upfront solar panel installation cost (no battery bank)</span>
              </div>
            </div>

            <div className="p-6 sm:p-8 rounded-3xl bg-white/[0.04] border border-white/10">
              <h2 className="text-2xl font-bold text-white mb-3">
                Off-Grid &amp; Hybrid <span className="text-[#22c55e]">Solar Systems</span>
              </h2>
              <p className="text-gray-300 text-sm leading-relaxed mb-4">
                Built for farms, remote properties, and sites facing frequent outages. Combines rooftop solar panels with lithium or solar battery storage for dependable backup power day and night.
              </p>
              <div className="flex items-center gap-2 text-sm text-[#22c55e]">
                <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                <span>Continuous backup for essential appliances and agricultural loads</span>
              </div>
            </div>
          </div>

          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-3xl font-bold text-white mb-2">
              Our Rooftop Solar <span className="text-[#22c55e]">Installation Process</span>
            </h2>
            <p className="text-gray-400 text-sm">
              End-to-end execution across Vijayawada, Pamarru, Krishna district, Guntur, Amaravathi, and Hyderabad.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
            {INSTALLATION_STEPS.map((item) => (
              <div key={item.step} className="p-5 rounded-2xl bg-white/[0.04] border border-white/10">
                <span className="text-xs font-mono text-[#22c55e] font-bold">STEP {item.step}</span>
                <h3 className="text-base font-bold text-white mt-2 mb-2">{item.title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-medium text-sm border border-white/15 transition-colors"
            >
              Browse Solar Products
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/subsidies"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-200 font-medium text-sm border border-white/10 transition-colors"
            >
              Check PM Surya Ghar Subsidy
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#22c55e] hover:bg-[#1ea34d] text-black font-semibold text-sm transition-colors"
            >
              Request Free Consultation
            </Link>
          </div>
        </div>
      </section>

      <SolarWaterPumps />
      <SolarOffGrid />
      <LeadForm />
    </div>
  );
}
