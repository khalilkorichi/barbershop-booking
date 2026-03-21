import React from 'react';
import { Scissors, Settings, Clock, Phone, Mail, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ARABIC_DAYS = {
  sunday: 'الأحد',
  monday: 'الاثنين',
  tuesday: 'الثلاثاء',
  wednesday: 'الأربعاء',
  thursday: 'الخميس',
  friday: 'الجمعة',
  saturday: 'السبت'
};

const Footer = ({ shopName = 'محل الحلاقة', contactChannels, workingHours }) => {
  const navigate = useNavigate();
  const year = new Date().getFullYear();

  return (
    <footer className="relative pt-16 pb-8 border-t border-border/50 bg-bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* Logo & Name */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center shadow-lg shadow-primary/20">
                <Scissors className="w-6 h-6 text-bg-dark" />
              </div>
              <span className="text-xl font-black text-text-primary">{shopName}</span>
            </div>
            <p className="text-text-secondary text-sm leading-relaxed">
              نقدم أفضل خدمات الحلاقة والعناية الشخصية بأعلى معايير الجودة والنظافة.
            </p>
          </div>

          {/* Working Hours */}
          {workingHours && (
            <div className="flex flex-col gap-4">
              <h3 className="text-lg font-bold text-text-primary flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary" />
                أوقات العمل
              </h3>
              <ul className="space-y-2 text-sm text-text-secondary">
                {Object.entries(ARABIC_DAYS).map(([dayKey, dayName]) => {
                  const dayData = workingHours[dayKey];
                  if (!dayData) return null;
                  
                  return (
                    <li key={dayKey} className="flex justify-between items-center bg-bg-card/50 p-2 rounded-lg border border-border/30">
                      <span className="font-medium">{dayName}</span>
                      {dayData.isOpen ? (
                        <span className="text-primary font-bold" dir="ltr">
                          {dayData.openTime} - {dayData.closeTime}
                        </span>
                      ) : (
                        <span className="text-danger font-medium text-xs bg-danger/10 px-2 py-0.5 rounded">
                          مغلق
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          {/* Contact Info */}
          {(contactChannels?.phone?.enabled || contactChannels?.whatsapp?.enabled) && (
            <div className="flex flex-col gap-4">
              <h3 className="text-lg font-bold text-text-primary flex items-center gap-2">
                <Phone className="w-5 h-5 text-primary" />
                تواصل معنا
              </h3>
              <ul className="space-y-3 text-sm text-text-secondary">
                {contactChannels.phone?.enabled && contactChannels.phone.number && (
                  <li className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-bg-card flex items-center justify-center border border-border/50">
                      <Phone className="w-4 h-4 text-primary" />
                    </div>
                    <span dir="ltr">{contactChannels.phone.number}</span>
                  </li>
                )}
              </ul>
            </div>
          )}
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-border/50">
          <p className="text-text-muted text-sm">
            © {year} {shopName}. جميع الحقوق محفوظة.
          </p>

          <button
            onClick={() => navigate('/admin/login')}
            className="text-text-muted/30 hover:text-text-muted/60 transition-colors cursor-pointer bg-transparent border-none p-2 flex items-center gap-2"
            title="لوحة التحكم"
          >
            <Settings className="w-4 h-4" />
            <span className="text-xs font-medium">الإدارة</span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
