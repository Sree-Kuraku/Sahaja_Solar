import { Home, Building2, PenTool } from 'lucide-react';

interface ServicesSectionProps {
  isPageHeader?: boolean;
}

const services = [
  {
    icon: Home,
    title: 'Residential Solar Installation',
    description: 'Customized rooftop solar installation for homes in Andhra Pradesh and Telangana. Lower electricity bills with net metering and PM Surya Ghar subsidy support.',
    image: 'https://images.pexels.com/photos/4254167/pexels-photo-4254167.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Residential rooftop solar panel installation on a home by Sahaja Solar',
  },
  {
    icon: Building2,
    title: 'Commercial Solar Installation',
    description: 'Scalable commercial rooftop solar systems for businesses, offices, schools, and factories. Reduce daytime operating power costs with reliable Tier-1 equipment.',
    image: 'https://images.pexels.com/photos/433308/pexels-photo-433308.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Commercial solar panel array installed on a business rooftop',
  },
  {
    icon: PenTool,
    title: 'Expert Solar Design & EPC',
    description: 'Site assessment, shadow analysis, custom on-grid or off-grid system engineering, DISCOM approvals, and commissioning tailored to your electricity usage.',
    image: 'https://images.pexels.com/photos/8853502/pexels-photo-8853502.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Solar engineer inspecting and designing a rooftop solar panel system',
  }
];

export default function ServicesSection({ isPageHeader = false }: ServicesSectionProps) {
  const HeadingTag = isPageHeader ? 'h1' : 'h2';
  const CardHeadingTag = isPageHeader ? 'h2' : 'h3';

  return (
    <section id="services" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <HeadingTag className="text-4xl md:text-5xl font-bold text-white mb-4">
            Solar Installation <span className="text-[#22c55e]">Services</span>
          </HeadingTag>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Residential, commercial, on-grid, and off-grid rooftop solar installation across Andhra Pradesh and Telangana.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.alt}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <div className="p-3 bg-[#22c55e] rounded-lg">
                    <service.icon className="w-6 h-6 text-white" />
                  </div>
                  <CardHeadingTag className="ml-4 text-xl font-bold text-gray-900">
                    {service.title}
                  </CardHeadingTag>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
