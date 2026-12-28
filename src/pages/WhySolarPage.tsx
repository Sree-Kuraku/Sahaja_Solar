import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import WhySolarSection from '../components/WhySolarSection';
import SolarCalculator from '../components/SolarCalculator';
import LeadForm from '../components/LeadForm';

export default function WhySolarPage() {
  return (
    <div className="pt-20 bg-[#0b0d11] min-h-screen text-white">
      <WhySolarSection isPageHeader />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-4 flex flex-wrap justify-center gap-3">
        <Link
          to="/subsidies"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#22c55e] hover:bg-[#1ea34d] text-black font-semibold text-sm transition-colors"
        >
          Check Rooftop Solar Subsidy
          <ArrowRight className="w-4 h-4" />
        </Link>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-medium text-sm border border-white/15 transition-colors"
        >
          Explore Solar Panels &amp; Inverters
        </Link>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-200 font-medium text-sm border border-white/10 transition-colors"
        >
          Talk to Our Team
        </Link>
      </div>

      <SolarCalculator />
      <LeadForm />
    </div>
  );
}
