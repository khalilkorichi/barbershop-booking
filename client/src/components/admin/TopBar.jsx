import React from 'react';
import { Menu, Bell, Sun, Moon } from 'lucide-react';
import useAuthStore from '../../store/authStore';
import useThemeStore from '../../store/themeStore';

const TopBar = ({ setMobileOpen }) => {
  const admin = useAuthStore((s) => s.admin);
  const { isDark, toggleTheme } = useThemeStore();

  return (
    <header className="sticky top-0 z-40 bg-bg-dark/80 backdrop-blur-xl border-b border-border/30 h-20 px-4 sm:px-8 flex items-center justify-between shadow-sm transition-colors duration-300">
      <div className="flex items-center gap-4">
        {/* Mobile Sidebar Toggle */}
        <button
          onClick={() => setMobileOpen(true)}
          className="lg:hidden p-2 text-text-muted hover:text-text-primary bg-bg-card rounded-xl border border-border/50 shadow-sm cursor-pointer"
        >
          <Menu size={24} />
        </button>

        <h1 className="text-xl sm:text-2xl font-black text-text-primary hidden sm:block">
          لوحة <span className="gradient-text">التحكم</span>
        </h1>
      </div>

      <div className="flex items-center gap-3">
        {/* Dark/Light Mode Toggle */}
        <button
          onClick={toggleTheme}
          title={isDark ? 'الوضع المضيء' : 'الوضع الداكن'}
          className="p-2.5 text-text-muted hover:text-primary bg-bg-card rounded-xl border border-border/50 shadow-sm cursor-pointer transition-all duration-300 hover:scale-110"
        >
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {/* Notifications (Mock) */}
        <button className="relative p-2.5 text-text-muted hover:text-primary bg-bg-card rounded-xl border border-border/50 shadow-sm cursor-pointer transition-colors duration-300">
          <Bell size={20} />
          <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-danger rounded-full border-2 border-bg-card translate-x-1/3 -translate-y-1/3 animate-pulse"></span>
        </button>

        {/* User Profile */}
        <div className="flex items-center gap-3 pr-4 border-r border-border/50">
          <div className="text-left hidden sm:block">
            <p className="text-sm font-bold text-text-primary leading-tight">
              {admin?.username || 'المسؤول الذكي'}
            </p>
            <p className="text-xs text-primary font-medium">مدير النظام</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary-dark to-primary flex items-center justify-center text-bg-dark font-black shadow-[0_0_15px_rgba(212,175,55,0.3)]">
            A
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopBar;
