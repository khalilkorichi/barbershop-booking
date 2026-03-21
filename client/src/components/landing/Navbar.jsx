import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Scissors, Menu, X } from 'lucide-react';

const Navbar = ({ shopName = 'محل الحلاقة' }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  const navLinks = [
    { label: 'الخدمات', id: 'services' },
    { label: 'كيف يعمل', id: 'how-it-works' },
    { label: 'احجز الآن', id: 'booking' },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-bg-dark/90 backdrop-blur-xl shadow-lg shadow-black/20 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center">
                <Scissors className="w-5 h-5 text-bg-dark" />
              </div>
              <span className="text-xl font-bold text-text-primary">{shopName}</span>
            </div>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className="text-text-secondary hover:text-primary transition-colors duration-300 font-medium cursor-pointer bg-transparent border-none text-base"
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={() => scrollTo('booking')}
                className="btn-primary text-sm px-6 py-2.5"
              >
                ✂️ احجز موعدك
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-text-primary p-2 cursor-pointer bg-transparent border-none"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-40 md:hidden"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25 }}
              className="fixed top-0 right-0 h-full w-72 bg-bg-card z-50 md:hidden flex flex-col p-8 gap-6 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-lg font-bold text-primary">{shopName}</span>
                <button onClick={() => setMobileMenuOpen(false)} className="text-text-secondary cursor-pointer bg-transparent border-none">
                  <X className="w-6 h-6" />
                </button>
              </div>
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className="text-right text-text-primary hover:text-primary transition-colors text-lg font-medium py-2 cursor-pointer bg-transparent border-none"
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={() => scrollTo('booking')}
                className="btn-primary w-full mt-4"
              >
                ✂️ احجز موعدك
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
