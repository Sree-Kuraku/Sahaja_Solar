import { IndianRupee, Zap, TrendingDown, Award } from 'lucide-react';

interface SubsidiesSectionProps {
  isPageHeader?: boolean;
}

const subsidies = [
  {
    icon: IndianRupee,
    title: 'PM Surya Ghar Muft Bijli Yojana',
    description: 'Central government rooftop solar subsidy for residential grid-connected homes. Direct benefit transfer (DBT) is credited after net metering and inspection.',
    benefits: ['₹30,000 for 1kW', '₹60,000 for 2kW', '₹78,000 for 3kW & above'],
    color: 'bg-blue-500'
  },
  {
    icon: Zap,
    title: 'Net Metering & Grid Benefits',
    description: 'Export surplus rooftop solar electricity to your local DISCOM grid in Andhra Pradesh or Telangana and offset monthly consumption.',
    benefits: ['Bidirectional net metering', 'Reduced monthly power bills', 'Grid-backed daytime generation'],
    color: 'bg-green-500'
  },
  {
    icon: TrendingDown,
    title: 'Solar Panel Subsidy Guidance',
    description: 'Our team assists homeowners with national portal registration, DISCOM feasibility review, and empanelled installation documentation for smooth subsidy processing.',
    benefits: ['Official portal filing support', 'DISCOM approval coordination', 'Direct bank account credit'],
    color: 'bg-purple-500'
  },
  {
    icon: Award,
    title: 'Commercial & Industrial Tax Benefits',
    description: 'While PM Surya Ghar applies to residential homes, commercial and industrial rooftop solar systems can benefit from applicable tax and depreciation provisions.',
    benefits: ['Accelerated depreciation (as eligible)', 'Lower peak-tariff electricity costs', 'Long-term energy cost stability'],
    color: 'bg-orange-500'
  }
];

export default function SubsidiesSection({ isPageHeader = false }: SubsidiesSectionProps) {
  const HeadingTag = isPageHeader ? 'h1' : 'h2';
  const CardHeadingTag = isPageHeader ? 'h2' : 'h3';

  return (
    <section id="subsidies" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <HeadingTag className="text-4xl md:text-5xl font-bold text-white mb-4">
            PM Surya Ghar <span className="text-[#22c55e]">Solar Subsidy</span>
          </HeadingTag>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Explore rooftop solar subsidy support under the PM Surya Ghar scheme, eligibility criteria, and solar installation incentives.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {subsidies.map((subsidy, index) => (
            <div
              key={index}
              className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-all duration-300"
            >
              <div className="flex items-start space-x-4">
                <div className={`${subsidy.color} p-4 rounded-xl flex-shrink-0`}>
                  <subsidy.icon className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <CardHeadingTag className="text-xl font-bold text-white mb-3">
                    {subsidy.title}
                  </CardHeadingTag>
                  <p className="text-gray-300 mb-4 leading-relaxed">
                    {subsidy.description}
                  </p>
                  <div className="space-y-2">
                    {subsidy.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-center text-[#22c55e]">
                        <span className="mr-2">✓</span>
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
