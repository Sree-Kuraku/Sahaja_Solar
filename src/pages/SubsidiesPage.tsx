import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import SubsidiesSection from '../components/SubsidiesSection';
import SolarCalculator from '../components/SolarCalculator';
import LeadForm from '../components/LeadForm';

const ELIGIBILITY_POINTS = [
  'Indian citizen residing in a home with an eligible rooftop and valid domestic electricity connection.',
  'Residential grid-connected rooftop solar system installed through an empanelled solar vendor.',
  'No prior central government rooftop solar subsidy availed for the same electricity connection.',
];

const APPLICATION_STEPS = [
  { step: '01', title: 'Register on National Portal', detail: 'Select your state (Andhra Pradesh or Telangana), electricity distribution company (DISCOM), and consumer number on the PM Surya Ghar portal.' },
  { step: '02', title: 'Feasibility & Vendor Selection', detail: 'Submit your rooftop solar application and proceed after DISCOM feasibility approval using approved Tier-1 components.' },
  { step: '03', title: 'Installation & Net Metering', detail: 'Complete solar panel installation, upload commissioning details, and apply for bidirectional net meter installation.' },
  { step: '04', title: 'Inspection & Direct Subsidy', detail: 'After DISCOM inspection and commissioning certificate issuance, enter bank details for direct subsidy transfer.' },
];

export default function SubsidiesPage() {
  return (
    <div className="pt-20 bg-[#0b0d11] min-h-screen text-white">
      <SubsidiesSection isPageHeader />

      {/* Eligibility & Application Process */}
      <section className="py-16 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 items-start mb-10">
            <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl bg-white/[0.04] border border-white/10">
              <h2 className="text-2xl font-bold text-white mb-4">
                Solar Subsidy <span className="text-[#22c55e]">Eligibility</span>
              </h2>
              <ul className="space-y-3">
                {ELIGIBILITY_POINTS.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-gray-300 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-[#22c55e] flex-shrink-0 mt-1" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-gray-400 mt-5 leading-relaxed">
                Final subsidy approval and disbursement follow official MNRE / PM Surya Ghar scheme guidelines and local DISCOM rules.
              </p>
            </div>

            <div className="lg:col-span-7">
              <h2 className="text-2xl font-bold text-white mb-4">
                PM Surya Ghar <span className="text-[#22c55e]">Application Process</span>
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {APPLICATION_STEPS.map((item) => (
                  <div key={item.step} className="p-5 rounded-2xl bg-white/[0.04] border border-white/10">
                    <span className="text-xs font-mono text-[#22c55e] font-bold">STEP {item.step}</span>
                    <h3 className="text-base font-bold text-white mt-1.5 mb-2">{item.title}</h3>
                    <p className="text-xs text-gray-400 leading-relaxed">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-medium text-sm border border-white/15 transition-colors"
            >
              View Installation Services
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/why-solar"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-200 font-medium text-sm border border-white/10 transition-colors"
            >
              Benefits of Solar Energy
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#22c55e] hover:bg-[#1ea34d] text-black font-semibold text-sm transition-colors"
            >
              Get Subsidy Assistance
            </Link>
          </div>
        </div>
      </section>

      <SolarCalculator />
      <LeadForm />
    </div>
  );
}
