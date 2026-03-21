import React, { useState, useEffect, useRef } from 'react';
import { useInView } from 'react-intersection-observer';
import { Users, Star, Clock, CalendarCheck } from 'lucide-react';
import AnimatedSection from '../ui/AnimatedSection';

const CountUp = ({ end, duration = 2000, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.5 });
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!inView || hasAnimated.current) return;
    hasAnimated.current = true;

    const startTime = Date.now();
    const step = () => {
      const progress = Math.min((Date.now() - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const StatsSection = ({ stats }) => {
  const items = [
    {
      icon: <Users className="w-7 h-7" />,
      value: stats?.totalClients || 500,
      suffix: '+',
      label: 'عميل راضٍ',
    },
    {
      icon: <Star className="w-7 h-7" />,
      value: 4.9,
      suffix: '',
      label: 'تقييم',
      isDecimal: true,
    },
    {
      icon: <CalendarCheck className="w-7 h-7" />,
      value: stats?.yearsExperience || 5,
      suffix: '+',
      label: 'سنوات خبرة',
    },
    {
      icon: <Clock className="w-7 h-7" />,
      value: stats?.avgWaitMinutes || 15,
      suffix: ' دقيقة',
      label: 'متوسط الانتظار',
    },
  ];

  return (
    <section className="relative py-16 overflow-hidden">
      {/* Gold gradient background */}
      <div className="absolute inset-0 bg-gradient-to-l from-primary/10 via-primary/5 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {items.map((item, index) => (
            <AnimatedSection key={index} delay={index * 0.1}>
              <div className="text-center p-6 rounded-2xl glass-light card-hover">
                <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-primary/15 flex items-center justify-center text-primary">
                  {item.icon}
                </div>
                <div className="text-3xl md:text-4xl font-black text-text-primary mb-2">
                  {item.isDecimal ? (
                    <span>4.9</span>
                  ) : (
                    <CountUp end={item.value} suffix={item.suffix} />
                  )}
                </div>
                <p className="text-text-secondary text-sm font-medium">{item.label}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
