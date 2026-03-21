import React from 'react';
import { Clock, Banknote } from 'lucide-react';
import AnimatedSection from '../ui/AnimatedSection';

const ServicesSection = ({ services = [] }) => {
  const defaultServices = [
    { name: 'قص شعر', duration: 30, price: 500, color: '#F59E0B' },
    { name: 'حلاقة ذقن', duration: 20, price: 300, color: '#3B82F6' },
    { name: 'قص + حلاقة', duration: 45, price: 700, color: '#22C55E' },
    { name: 'صبغة شعر', duration: 60, price: 1500, color: '#A855F7' },
  ];

  const displayServices = services.length > 0 ? services : defaultServices;

  return (
    <section id="services" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-black mb-4">
              <span className="gradient-text">خدماتنا</span>
            </h2>
            <p className="text-text-secondary text-lg max-w-xl mx-auto">
              نقدم لك مجموعة متنوعة من الخدمات بأعلى جودة
            </p>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayServices.filter(s => s.isActive !== false).map((service, index) => (
            <AnimatedSection key={service._id || index} delay={index * 0.1}>
              <div
                className="glass rounded-2xl p-6 card-hover group relative overflow-hidden"
              >
                {/* Color accent line */}
                <div
                  className="absolute top-0 right-0 left-0 h-1 rounded-t-2xl"
                  style={{ backgroundColor: service.color || '#F59E0B' }}
                />

                {/* Icon */}
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: `${service.color || '#F59E0B'}20` }}
                >
                  <span className="text-2xl">✂️</span>
                </div>

                {/* Name */}
                <h3 className="text-xl font-bold text-text-primary mb-4">{service.name}</h3>

                {/* Details */}
                <div className="flex items-center gap-4 text-text-secondary text-sm">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4" />
                    <span>{service.duration} دقيقة</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Banknote className="w-4 h-4" />
                    <span className="font-bold text-primary">{service.price} د.ج</span>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
