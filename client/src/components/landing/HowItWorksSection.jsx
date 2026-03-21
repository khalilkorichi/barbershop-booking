import React from 'react';
import { CalendarDays, Clock, UserCheck, CheckCircle } from 'lucide-react';
import AnimatedSection from '../ui/AnimatedSection';

const steps = [
  {
    icon: <CalendarDays className="w-7 h-7" />,
    title: 'اختر اليوم',
    description: 'حدد التاريخ المناسب لك من التقويم',
    color: '#3B82F6',
  },
  {
    icon: <Clock className="w-7 h-7" />,
    title: 'اختر الساعة',
    description: 'اختر الوقت المتاح الذي يناسبك',
    color: '#22C55E',
  },
  {
    icon: <UserCheck className="w-7 h-7" />,
    title: 'أدخل بياناتك',
    description: 'سجل اسمك واختر الخدمة المطلوبة',
    color: '#F59E0B',
  },
  {
    icon: <CheckCircle className="w-7 h-7" />,
    title: 'تأكيد الحجز',
    description: 'تم الحجز! يمكنك التواصل للتأكيد',
    color: '#A855F7',
  },
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="py-20 relative">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/3 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-black mb-4">
              <span className="gradient-text">كيف يعمل؟</span>
            </h2>
            <p className="text-text-secondary text-lg max-w-xl mx-auto">
              أربع خطوات بسيطة لحجز موعدك
            </p>
          </div>
        </AnimatedSection>

        <div className="relative">
          {/* Connecting Line (Desktop only) */}
          <div className="hidden lg:block absolute top-1/2 left-[10%] right-[10%] h-0.5 bg-gradient-to-l from-primary/30 via-primary/20 to-primary/30 -translate-y-1/2" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <AnimatedSection key={index} delay={index * 0.15}>
                <div className="relative text-center group">
                  {/* Step number */}
                  <div className="absolute -top-3 right-4 w-7 h-7 rounded-full bg-primary text-bg-dark text-xs font-bold flex items-center justify-center z-10">
                    {index + 1}
                  </div>

                  <div className="glass rounded-2xl p-8 card-hover">
                    {/* Icon */}
                    <div
                      className="w-16 h-16 mx-auto mb-5 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
                      style={{
                        backgroundColor: `${step.color}15`,
                        color: step.color,
                      }}
                    >
                      {step.icon}
                    </div>

                    <h3 className="text-lg font-bold text-text-primary mb-2">{step.title}</h3>
                    <p className="text-text-secondary text-sm">{step.description}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
