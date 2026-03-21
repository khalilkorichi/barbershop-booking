import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  CalendarDays,
  Users,
  ListOrdered,
  DollarSign,
  BarChart3,
  Settings,
  Scissors,
  LogOut,
  X
} from 'lucide-react';
import useAuthStore from '../../store/authStore';

const navItems = [
  { icon: <LayoutDashboard size={20} />, label: 'الرئيسية', path: '/admin/dashboard' },
  { icon: <CalendarDays size={20} />, label: 'المواعيد', path: '/admin/appointments' },
  { icon: <Users size={20} />, label: 'العملاء', path: '/admin/clients' },
  { icon: <ListOrdered size={20} />, label: 'قائمة الانتظار', path: '/admin/waitlist' },
  { icon: <DollarSign size={20} />, label: 'المالية', path: '/admin/finance' },
  { icon: <BarChart3 size={20} />, label: 'التحليلات', path: '/admin/analytics' },
  { icon: <Settings size={20} />, label: 'الإعدادات', path: '/admin/settings' },
];

const Sidebar = ({ mobileOpen, setMobileOpen }) => {
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/admin/login');
    } catch (err) {
      console.error('Logout failed:', err);
    }
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-bg-card border-l border-border/30 w-64 shadow-2xl relative z-50">
      {/* Header */}
      <div className="p-6 flex items-center justify-between border-b border-border/30">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center shadow-lg shadow-primary/20">
            <Scissors className="w-5 h-5 text-bg-dark" />
          </div>
          <span className="text-xl font-black text-text-primary">الإدارة</span>
        </div>
        
        {/* Mobile Close Button */}
        <button 
          className="lg:hidden text-text-muted hover:text-text-primary p-1 bg-transparent border-none cursor-pointer"
          onClick={() => setMobileOpen(false)}
        >
          <X size={24} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) => `
              flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group font-medium
              ${isActive 
                ? 'bg-primary/10 text-primary border border-primary/20 shadow-[0_0_15px_rgba(212,175,55,0.05)]' 
                : 'text-text-secondary hover:bg-bg-dark hover:text-text-primary border border-transparent'
              }
            `}
          >
            <span className="transition-transform duration-300 group-hover:scale-110">
              {item.icon}
            </span>
            {item.label}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-border/30">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-danger hover:bg-danger/10 hover:border-danger/20 transition-all duration-300 font-medium bg-transparent border border-transparent cursor-pointer"
        >
          <LogOut size={20} />
          تسجيل الخروج
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden lg:block h-screen sticky top-0">
        <SidebarContent />
      </div>

      {/* Mobile Sidebar (Drawer) */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          
          {/* Sidebar */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="relative"
          >
            <SidebarContent />
          </motion.div>
        </div>
      )}
    </>
  );
};

export default Sidebar;
