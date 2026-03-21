import React from 'react';
import { motion } from 'framer-motion';
import { Scissors, ChevronDown } from 'lucide-react';
import LiveStatusBadge from '../booking/LiveStatusBadge';

const HeroSection = ({ shopName = 'محل الحلاقة', busyLevel }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Decorative Elements */}
      <div className="blur-circle w-[500px] h-[500px] bg-primary top-[-100px] right-[-100px]" />
      <div className="blur-circle w-[400px] h-[400px] bg-blue-500 bottom-[-50px] left-[-100px]" />
      <div className="blur-circle w-[300px] h-[300px] bg-purple-500 top-[40%] left-[30%]" />

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-primary/30 rounded-full"
            style={{
              top: `${20 + Math.random() * 60}%`,
              left: `${10 + Math.random() * 80}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Logo */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', duration: 1, delay: 0.2 }}
          className="w-24 h-24 mx-auto mb-8 rounded-2xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center shadow-2xl shadow-primary/30"
        >
          <Scissors className="w-12 h-12 text-bg-dark" />
        </motion.div>

        {/* Shop Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-5xl md:text-7xl font-black mb-6 leading-tight"
        >
          <span className="gradient-text">{shopName}</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-xl md:text-2xl text-text-secondary mb-8 max-w-2xl mx-auto"
        >
          إطلالتك تبدأ من هنا — احجز موعدك بسهولة واحصل على أفضل خدمة
        </motion.p>

        {/* Live Status Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mb-10"
        >
          <LiveStatusBadge busyLevel={busyLevel} />
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <button
            onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary text-lg px-10 py-4 animate-pulse-glow"
          >
            ✂️ احجز الآن
          </button>
        </motion.div>
      </div>

      {/* Scroll Arrow */}
      <div className="absolute bottom-8 left-1/2 animate-bounce-arrow">
        <ChevronDown className="w-8 h-8 text-text-muted" />
      </div>
    </section>
  );
};

export default HeroSection;
