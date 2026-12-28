import { TrendingDown, Leaf, Shield, IndianRupee } from 'lucide-react';

interface WhySolarSectionProps {
  isPageHeader?: boolean;
}

const benefits = [
  {
    icon: IndianRupee,
    title: 'Solar Electricity Savings',
    description: 'Cut monthly power bills by up to 90% with rooftop solar installation and protect your home or business against rising electricity tariffs.',
    stat: '90%',
    statLabel: 'Bill Reduction'
  },
  {
    icon: Leaf,
    title: 'Clean Renewable Energy',
    description: 'Generate clean electricity right on your rooftop, lowering carbon emissions and supporting a sustainable future across Andhra Pradesh and Telangana.',
    stat: '4 Tons',
    statLabel: 'CO₂ Saved/Year'
  },
  {
    icon: Shield,
    title: 'Long-Term Energy Independence',
    description: 'Produce dependable daytime power with low maintenance and Tier-1 solar modules designed for decades of reliable output.',
    stat: '25 Years',
    statLabel: 'System Life'
  },
  {
    icon: TrendingDown,
    title: 'Higher Property Value',
    description: 'Properties equipped with rooftop solar energy solutions attract energy-conscious buyers and deliver strong long-term returns.',
    stat: '15%',
    statLabel: 'Value Increase'
  }
];

export default function WhySolarSection({ isPageHeader = false }: WhySolarSectionProps) {
  const HeadingTag = isPageHeader ? 'h1' : 'h2';
  const CardHeadingTag = isPageHeader ? 'h2' : 'h3';

  return (
    <section id="why-solar" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <HeadingTag className="text-4xl md:text-5xl font-bold text-white mb-4">
            Benefits of <span className="text-[#22c55e]">Solar Energy</span>
          </HeadingTag>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            See how rooftop solar delivers lasting electricity savings and reliable renewable energy solutions for homes and businesses.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-8 hover:bg-white/15 transition-all duration-300 hover:scale-105"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="p-4 bg-[#22c55e] rounded-xl">
                  <benefit.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-[#22c55e]">{benefit.stat}</div>
                  <div className="text-sm text-gray-400">{benefit.statLabel}</div>
                </div>
              </div>
              <CardHeadingTag className="text-2xl font-bold text-white mb-3">
                {benefit.title}
              </CardHeadingTag>
              <p className="text-gray-300 leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
