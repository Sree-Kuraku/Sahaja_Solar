import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Gallery from '../components/Gallery';
import LeadForm from '../components/LeadForm';

export default function GalleryPage() {
  return (
    <div className="pt-20 bg-[#0b0d11] min-h-screen text-white">
      <Gallery isPageHeader />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 flex flex-wrap justify-center gap-3">
        <Link
          to="/services"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-medium text-sm border border-white/15 transition-colors"
        >
          Residential &amp; Commercial Services
          <ArrowRight className="w-4 h-4" />
        </Link>
        <Link
          to="/subsidies"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-200 font-medium text-sm border border-white/10 transition-colors"
        >
          PM Surya Ghar Subsidy
        </Link>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#22c55e] hover:bg-[#1ea34d] text-black font-semibold text-sm transition-colors"
        >
          Plan Your Rooftop Project
        </Link>
      </div>

      <LeadForm />
    </div>
  );
}
