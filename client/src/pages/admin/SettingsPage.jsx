import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Store, CalendarOff, Scissors, Phone, Bell, 
  ShieldCheck, Palette, DatabaseBackup, Save, Plus, Trash2,
  Sun, Moon, ToggleLeft, ToggleRight, Download,
  Key, Eye, EyeOff, Check
} from 'lucide-react';
import axiosInstance from '../../services/api';

// ── Input component ────────────────────────────────────────────────────────────
const Field = ({ label, children, hint }) => (
  <div>
    <label className="block text-sm font-medium text-text-secondary mb-2">{label}</label>
    {children}
    {hint && <p className="text-xs text-text-muted mt-1">{hint}</p>}
  </div>
);

const Input = ({ className = '', ...props }) => (
  <input
    className={`w-full bg-bg-dark border border-border/50 rounded-xl py-2.5 px-4 text-sm text-text-primary focus:border-primary outline-none transition-all placeholder:text-text-muted/60 ${className}`}
    {...props}
  />
);

const TabButton = ({ active, icon: Icon, label, onClick }) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-3 w-full p-3 rounded-xl transition-all border-none cursor-pointer text-sm font-medium ${
      active
        ? 'bg-primary/10 text-primary'
        : 'text-text-secondary hover:bg-bg-dark hover:text-text-primary bg-transparent'
    }`}
  >
    <Icon className="w-5 h-5 shrink-0" />
    <span className="text-right truncate">{label}</span>
  </button>
);

// ── Days of week ───────────────────────────────────────────────────────────────
const DAYS = [
  { id: 0, name: 'الأحد' },
  { id: 1, name: 'الاثنين' },
  { id: 2, name: 'الثلاثاء' },
  { id: 3, name: 'الأربعاء' },
  { id: 4, name: 'الخميس' },
  { id: 5, name: 'الجمعة' },
  { id: 6, name: 'السبت' },
];

const defaultHours = {
  sunday:    { open: false, from: '09:00', to: '22:00' },
  monday:    { open: true,  from: '09:00', to: '22:00' },
  tuesday:   { open: true,  from: '09:00', to: '22:00' },
  wednesday: { open: true,  from: '09:00', to: '22:00' },
  thursday:  { open: true,  from: '09:00', to: '22:00' },
  friday:    { open: true,  from: '14:00', to: '22:00' },
  saturday:  { open: true,  from: '09:00', to: '22:00' },
};

// ── Tab: Working Hours ─────────────────────────────────────────────────────────
const WorkingHoursTab = ({ scheduleData, onScheduleChange }) => {
  const [hours, setHours] = useState(defaultHours);

  useEffect(() => {
    if (scheduleData?.weeklyHours) {
      const dbHours = {};
      Object.entries(scheduleData.weeklyHours).forEach(([dayKey, data]) => {
        dbHours[dayKey] = {
          open: data.isOpen,
          from: data.openTime,
          to: data.closeTime
        };
      });
      setHours(prev => ({ ...prev, ...dbHours }));
    }
  }, [scheduleData]);

  const updateParent = (newHours) => {
    if (onScheduleChange) {
      const formatted = {};
      Object.entries(newHours).forEach(([dayKey, data]) => {
        formatted[dayKey] = {
          isOpen: data.open,
          openTime: data.from,
          closeTime: data.to
        };
      });
      onScheduleChange(formatted);
    }
  };

  const toggle = (dayKey) => {
    const newHours = { ...hours, [dayKey]: { ...hours[dayKey], open: !hours[dayKey].open } };
    setHours(newHours);
    updateParent(newHours);
  };

  const setTime = (dayKey, key, val) => {
    const newHours = { ...hours, [dayKey]: { ...hours[dayKey], [key]: val } };
    setHours(newHours);
    updateParent(newHours);
  };

  const dayKeys = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-bold text-text-primary border-b border-border/50 pb-3">أوقات العمل الأسبوعية</h2>
      <div className="space-y-3">
        {DAYS.map((day, index) => {
          const dayKey = dayKeys[index];
          return (
            <div key={dayKey} className={`flex flex-wrap items-center gap-4 p-4 rounded-xl border transition-all ${hours[dayKey].open ? 'border-primary/20 bg-primary/5' : 'border-border/30 bg-bg-dark/40'}`}>
              <div className="w-24 font-medium text-text-primary">{day.name}</div>
              
              {/* Toggle */}
              <button onClick={() => toggle(dayKey)} className="border-none bg-transparent cursor-pointer">
                {hours[dayKey].open
                  ? <ToggleRight className="w-8 h-8 text-primary" />
                  : <ToggleLeft className="w-8 h-8 text-text-muted" />}
              </button>

              {hours[dayKey].open ? (
                <div className="flex items-center gap-3 text-sm" dir="ltr">
                  <input
                    type="time" value={hours[dayKey].from}
                    onChange={e => setTime(dayKey, 'from', e.target.value)}
                    className="bg-bg-dark border border-border/50 rounded-lg px-3 py-1.5 text-text-primary outline-none focus:border-primary"
                  />
                  <span className="text-text-muted">—</span>
                  <input
                    type="time" value={hours[dayKey].to}
                    onChange={e => setTime(dayKey, 'to', e.target.value)}
                    className="bg-bg-dark border border-border/50 rounded-lg px-3 py-1.5 text-text-primary outline-none focus:border-primary"
                  />
                </div>
              ) : (
                <span className="text-sm text-danger font-medium">مغلق</span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

const ServicesTab = ({ servicesData, onServicesChange }) => {
  const [services, setServices] = useState([]);

  useEffect(() => {
    if (servicesData) {
      setServices(servicesData);
    }
  }, [servicesData]);

  const updateParent = (newServices) => {
    if (onServicesChange) {
      onServicesChange(newServices);
    }
  };

  const toggleActive = (id) => {
    const next = services.map(sv => sv._id === id ? { ...sv, active: !sv.active } : sv);
    setServices(next);
    updateParent(next);
  };

  const deleteService = (id) => {
    const next = services.filter(sv => sv._id !== id);
    setServices(next);
    updateParent(next);
  };

  const addNew = () => {
    const next = [...services, { _id: Date.now().toString(), name: 'خدمة جديدة', duration: 30, price: 0, active: true }];
    setServices(next);
    updateParent(next);
  };

  const update = (id, key, val) => {
    const next = services.map(sv => sv._id === id ? { ...sv, [key]: val } : sv);
    setServices(next);
    updateParent(next);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-border/50 pb-3">
        <h2 className="text-lg font-bold text-text-primary">إدارة الخدمات</h2>
        <button onClick={addNew} className="flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary border border-primary/20 rounded-xl text-sm font-medium hover:bg-primary/20 transition-colors cursor-pointer border-none">
          <Plus className="w-4 h-4" />خدمة جديدة
        </button>
      </div>

      <div className="space-y-3">
        {services.map(sv => (
          <motion.div key={sv._id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="flex flex-wrap items-center gap-3 p-4 bg-bg-dark/50 rounded-xl border border-border/30 group"
          >
            <div className="flex-1 min-w-[150px]">
              <input
                value={sv.name}
                onChange={e => update(sv._id, 'name', e.target.value)}
                className="w-full bg-transparent text-text-primary font-medium outline-none border-b border-transparent focus:border-primary/50 py-0.5 transition-all text-sm"
              />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-text-muted">المدة:</span>
              <input type="number" min="5" step="5" value={sv.duration}
                onChange={e => update(sv._id, 'duration', +e.target.value)}
                className="w-16 bg-bg-card border border-border/50 rounded-lg px-2 py-1 text-sm text-text-primary outline-none focus:border-primary text-center"
              />
              <span className="text-xs text-text-muted">د</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-text-muted">السعر:</span>
              <input type="number" min="0" value={sv.price}
                onChange={e => update(sv._id, 'price', +e.target.value)}
                className="w-20 bg-bg-card border border-border/50 rounded-lg px-2 py-1 text-sm text-text-primary outline-none focus:border-primary text-center"
              />
              <span className="text-xs text-text-muted">دج</span>
            </div>
            <button onClick={() => toggleActive(sv._id)} className="border-none bg-transparent cursor-pointer">
              {sv.active
                ? <ToggleRight className="w-7 h-7 text-success" />
                : <ToggleLeft className="w-7 h-7 text-text-muted" />}
            </button>
            <button onClick={() => deleteService(sv._id)}
              className="p-1.5 text-danger hover:bg-danger/10 rounded-lg transition-colors border-none bg-transparent cursor-pointer opacity-0 group-hover:opacity-100"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

// ── Tab: Contact ───────────────────────────────────────────────────────────────
const ContactTab = ({ contactData, onContactChange }) => {
  const [data, setData] = useState({
    phone: { enabled: true, number: '' },
    whatsapp: { enabled: true, number: '' }
  });

  useEffect(() => {
    if (contactData) {
      setData({
        phone: contactData.phone || { enabled: true, number: '' },
        whatsapp: contactData.whatsapp || { enabled: true, number: '' }
      });
    }
  }, [contactData]);

  const handleChange = (type, field, val) => {
    const next = { ...data, [type]: { ...data[type], [field]: val } };
    setData(next);
    if (onContactChange) onContactChange(next);
  };

  return (
    <div className="space-y-6">
      <h2 className="text-lg font-bold text-text-primary border-b border-border/50 pb-3">معلومات التواصل</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Field label="رقم الهاتف الرئيسي">
          <Input type="tel" dir="ltr" placeholder="+966 5XX XXX XXXX" 
            value={data.phone.number} 
            onChange={e => handleChange('phone', 'number', e.target.value)} 
          />
        </Field>
        <Field label="رقم WhatsApp">
          <Input type="tel" dir="ltr" placeholder="+966 5XX XXX XXXX" 
            value={data.whatsapp.number} 
            onChange={e => handleChange('whatsapp', 'number', e.target.value)} 
          />
        </Field>
        <Field label="البريد الإلكتروني">
          <Input type="email" dir="ltr" placeholder="info@salon.com" defaultValue="info@elegance-salon.com" />
        </Field>
        <Field label="رابط الموقع الإلكتروني">
          <Input type="url" dir="ltr" placeholder="https://salon.com" />
        </Field>
        <Field label="العنوان" hint="يظهر في صفحة التواصل معنا">
          <Input placeholder="شارع الملك فهد، الرياض" defaultValue="شارع الأمير محمد، جدة" />
        </Field>
        <Field label="رابط الخريطة">
          <Input type="url" dir="ltr" placeholder="https://maps.google.com/..." />
        </Field>
      </div>
      <div>
        <h3 className="text-sm font-bold text-text-secondary mb-4">حسابات التواصل الاجتماعي</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {['Instagram', 'Snapchat', 'TikTok', 'Twitter / X'].map(platform => (
            <Field key={platform} label={platform}>
              <Input dir="ltr" placeholder={`@username`} />
            </Field>
          ))}
        </div>
      </div>
    </div>
  );
};

// ── Tab: Notifications ─────────────────────────────────────────────────────────
const NotificationsTab = ({ notificationsData, onNotificationsChange }) => {
  const [notifs, setNotifs] = useState({
    notifyOnNewBooking: true,
    notifyOnCancellation: true,
    sendClientReminder: false,
    dailySummary: false,
  });

  useEffect(() => {
    if (notificationsData) {
      setNotifs({
        notifyOnNewBooking: notificationsData.notifyOnNewBooking ?? true,
        notifyOnCancellation: notificationsData.notifyOnCancellation ?? true,
        sendClientReminder: notificationsData.sendClientReminder ?? false,
        dailySummary: notificationsData.dailySummary ?? false,
      });
    }
  }, [notificationsData]);

  const toggle = (k) => {
    const next = { ...notifs, [k]: !notifs[k] };
    setNotifs(next);
    if (onNotificationsChange) onNotificationsChange(next);
  };

  const items = [
    { key: 'notifyOnNewBooking', label: 'حجز جديد', desc: 'إشعار عن وجود حجز جديد' },
    { key: 'sendClientReminder', label: 'تذكير بالموعد للعميل', desc: 'تذكير العميل قبل الموعد بساعة بموعده' },
    { key: 'notifyOnCancellation', label: 'إلغاء الموعد', desc: 'إشعار الإدارة عند إلغاء موعد' },
    { key: 'dailySummary', label: 'تقرير اليوم', desc: 'إرسال تقرير يومي لصاحب المحل' },
  ];

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-bold text-text-primary border-b border-border/50 pb-3">إعدادات الإشعارات</h2>
      <div className="space-y-3">
        {items.map(item => (
          <div key={item.key} className="flex items-center justify-between p-4 bg-bg-dark/40 rounded-xl border border-border/30">
            <div>
              <p className="font-medium text-text-primary text-sm">{item.label}</p>
              <p className="text-xs text-text-muted mt-0.5">{item.desc}</p>
            </div>
            <button onClick={() => toggle(item.key)} className="border-none bg-transparent cursor-pointer shrink-0 ml-4">
              {notifs[item.key]
                ? <ToggleRight className="w-8 h-8 text-primary" />
                : <ToggleLeft className="w-8 h-8 text-text-muted" />}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

// ── Tab: Security ──────────────────────────────────────────────────────────────
const SecurityTab = () => {
  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (!oldPassword || !newPassword || !confirmPassword) {
      alert('يرجى تعبئة جميع الحقول');
      return;
    }
    if (newPassword !== confirmPassword) {
      alert('كلمة المرور الجديدة غير متطابقة');
      return;
    }

    setLoading(true);
    try {
      await axiosInstance.put('/auth/change-password', {
        currentPassword: oldPassword,
        newPassword
      });
      alert('تم تغيير كلمة المرور بنجاح');
      setOldPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err) {
      console.error('Failed to change password:', err);
      alert(err.response?.data?.message || 'فشل تغيير كلمة المرور');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-lg font-bold text-text-primary border-b border-border/50 pb-3">تغيير كلمة المرور</h2>
      <div className="max-w-sm space-y-4">
        <Field label="كلمة المرور الحالية">
          <div className="relative">
            <Input 
              type={showOld ? 'text' : 'password'} 
              placeholder="••••••••" 
              className="pl-10" 
              value={oldPassword}
              onChange={e => setOldPassword(e.target.value)}
            />
            <button onClick={() => setShowOld(v => !v)} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary border-none bg-transparent cursor-pointer">
              {showOld ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </Field>
        <Field label="كلمة المرور الجديدة">
          <div className="relative">
            <Input 
              type={showNew ? 'text' : 'password'} 
              placeholder="••••••••" 
              className="pl-10" 
              value={newPassword}
              onChange={e => setNewPassword(e.target.value)}
            />
            <button onClick={() => setShowNew(v => !v)} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary border-none bg-transparent cursor-pointer">
              {showNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </Field>
        <Field label="تأكيد كلمة المرور الجديدة">
          <Input 
            type="password" 
            placeholder="••••••••" 
            value={confirmPassword}
            onChange={e => setConfirmPassword(e.target.value)}
          />
        </Field>
        <button onClick={handleSave} disabled={loading}
          className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-sm transition-all cursor-pointer border-none disabled:opacity-50 bg-primary text-bg-dark hover:bg-primary-dark`}
        >
          {loading ? 'جاري التغيير...' : <><Key className="w-4 h-4" />تغيير كلمة المرور</>}
        </button>
      </div>

      <div className="border-t border-border/30 pt-6">
        <h3 className="font-bold text-text-primary mb-4">إعدادات إضافية</h3>
        <div className="space-y-3 max-w-md">
          {[
            { label: 'المصادقة بخطوتين (2FA)', desc: 'تعزيز أمان الحساب' },
            { label: 'تسجيل الدخول المشبوه', desc: 'إشعار عند تسجيل دخول من جهاز جديد' },
            { label: 'تسجيل الخروج التلقائي', desc: 'تسجيل الخروج بعد 30 دقيقة خمول' },
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-between p-3 bg-bg-dark/40 rounded-xl border border-border/30">
              <div>
                <p className="font-medium text-text-primary text-sm">{item.label}</p>
                <p className="text-xs text-text-muted">{item.desc}</p>
              </div>
              <button className="border-none bg-transparent cursor-pointer">
                <ToggleLeft className="w-7 h-7 text-text-muted" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ── Tab: Appearance ────────────────────────────────────────────────────────────
const AppearanceTab = ({ appearanceData, onAppearanceChange }) => {
  const [primaryColor, setPrimaryColor] = useState('#D4AF37');
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState('ar');
  const presets = ['#D4AF37', '#3B82F6', '#10B981', '#8B5CF6', '#EF4444', '#F97316'];

  useEffect(() => {
    if (appearanceData) {
      setPrimaryColor(appearanceData.primaryColor ?? '#D4AF37');
      setDarkMode(appearanceData.darkMode ?? false);
      setLanguage(appearanceData.language ?? 'ar');
    }
  }, [appearanceData]);

  const updateParent = (key, val) => {
    if (onAppearanceChange) {
      onAppearanceChange({ primaryColor, darkMode, language, [key]: val });
    }
  };

  const handleColorChange = (c) => {
    setPrimaryColor(c);
    updateParent('primaryColor', c);
  };

  const handleDarkChange = (val) => {
    setDarkMode(val);
    updateParent('darkMode', val);
  };

  const handleLangChange = (val) => {
    setLanguage(val);
    updateParent('language', val);
  };

  return (
    <div className="space-y-6">
      <h2 className="text-lg font-bold text-text-primary border-b border-border/50 pb-3">تخصيص المظهر</h2>
      <div>
        <p className="text-sm font-medium text-text-secondary mb-3">اللون الأساسي</p>
        <div className="flex items-center gap-3">
          {presets.map(c => (
            <button key={c} onClick={() => handleColorChange(c)}
              style={{ backgroundColor: c }}
              className={`w-9 h-9 rounded-full border-2 transition-all cursor-pointer ${primaryColor === c ? 'border-white scale-110 shadow-lg' : 'border-transparent hover:scale-105'}`}
            />
          ))}
          <input type="color" value={primaryColor} onChange={e => handleColorChange(e.target.value)}
            className="w-9 h-9 rounded-full cursor-pointer border-none bg-transparent"
            title="لون مخصص"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <p className="text-sm font-medium text-text-secondary mb-3">الوضع الافتراضي</p>
          <div className="flex gap-3">
            <button onClick={() => handleDarkChange(true)} className={`flex-1 p-3 rounded-xl border text-sm font-medium cursor-pointer flex items-center justify-center gap-2 ${darkMode ? 'border-primary bg-primary/10 text-primary' : 'border-border/50 text-text-secondary hover:border-primary/30 bg-transparent'}`}>
              <Moon className="w-4 h-4" />داكن
            </button>
            <button onClick={() => handleDarkChange(false)} className={`flex-1 p-3 rounded-xl border text-sm font-medium cursor-pointer flex items-center justify-center gap-2 ${!darkMode ? 'border-primary bg-primary/10 text-primary' : 'border-border/50 text-text-secondary hover:border-primary/30 bg-transparent'}`}>
              <Sun className="w-4 h-4" />مضيء
            </button>
          </div>
        </div>
        <div>
          <p className="text-sm font-medium text-text-secondary mb-3">لغة البرنامج</p>
          <div className="flex gap-3">
            <button onClick={() => handleLangChange('ar')} className={`flex-1 p-3 rounded-xl border text-sm font-medium cursor-pointer flex items-center justify-center ${language === 'ar' ? 'border-primary bg-primary/10 text-primary' : 'border-border/50 text-text-secondary hover:border-primary/30 bg-transparent'}`}>
              RTL (عربي)
            </button>
            <button onClick={() => handleLangChange('fr')} className={`flex-1 p-3 rounded-xl border text-sm font-medium cursor-pointer flex items-center justify-center ${language === 'fr' ? 'border-primary bg-primary/10 text-primary' : 'border-border/50 text-text-secondary hover:border-primary/30 bg-transparent'}`}>
              LTR (Français)
            </button>
          </div>
        </div>
      </div>
      <div>
        <p className="text-sm font-medium text-text-secondary mb-3">شعار المحل</p>
        <div className="border-2 border-dashed border-border/50 rounded-xl p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
          <div className="text-text-muted text-sm">اسحب صورة هنا أو انقر للرفع</div>
          <div className="text-xs text-text-muted/60 mt-1">PNG, JPG حتى 2MB</div>
        </div>
      </div>
    </div>
  );
};

// ── Tab: Backup ────────────────────────────────────────────────────────────────
const BackupTab = () => {
  const [exporting, setExporting] = useState(false);

  const handleExport = async () => {
    setExporting(true);
    try {
      const res = await axiosInstance.get('/backup/export', { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `backup_${Date.now()}.json`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      console.error('Backup export failed:', err);
      alert('فشل تصدير البيانات. يرجى المحاولة مرة أخرى.');
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-lg font-bold text-text-primary border-b border-border/50 pb-3">النسخ الاحتياطي واستعادة البيانات</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="p-6 bg-bg-dark/50 rounded-xl border border-border/30 space-y-4">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
            <Download className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h3 className="font-bold text-text-primary">تصدير البيانات</h3>
            <p className="text-sm text-text-muted mt-1">تحميل نسخة احتياطية كاملة من قاعدة البيانات بصيغة JSON</p>
          </div>
          <button onClick={handleExport} disabled={exporting}
            className="w-full px-4 py-2.5 bg-primary text-bg-dark rounded-xl font-bold text-sm hover:bg-primary-dark transition-colors cursor-pointer border-none disabled:opacity-60 flex items-center justify-center gap-2"
          >
            <Download className="w-4 h-4" />
            {exporting ? 'جاري التصدير...' : 'تصدير الآن'}
          </button>
        </div>
        <div className="p-6 bg-bg-dark/50 rounded-xl border border-border/30 space-y-4">
          <div className="w-12 h-12 rounded-xl bg-warning/10 flex items-center justify-center">
            <DatabaseBackup className="w-6 h-6 text-warning" />
          </div>
          <div>
            <h3 className="font-bold text-text-primary">استيراد بيانات</h3>
            <p className="text-sm text-text-muted mt-1">استعادة البيانات من ملف نسخة احتياطية سابقة (JSON)</p>
          </div>
          <label className="w-full px-4 py-2.5 bg-warning/10 text-warning border border-warning/20 rounded-xl font-bold text-sm hover:bg-warning/20 transition-colors cursor-pointer flex items-center justify-center gap-2">
            <DatabaseBackup className="w-4 h-4" />
            اختر ملف للاستيراد
            <input type="file" accept=".json" className="hidden" />
          </label>
        </div>
      </div>
      <div className="p-4 bg-danger/5 border border-danger/20 rounded-xl text-sm text-danger">
        ⚠️ تحذير: عملية الاستيراد ستحل محل البيانات الحالية بالكامل. تأكد من عمل نسخة احتياطية قبل الاستيراد.
      </div>
    </div>
  );
};

// ── Tab: Special Days ──────────────────────────────────────────────────────────
const SpecialDaysTab = ({ specialDaysData, onSpecialDaysChange }) => {
  const [days, setDays] = useState([]);

  useEffect(() => {
    if (specialDaysData) {
      setDays(specialDaysData.map(d => ({
        ...d,
        date: d.date ? new Date(d.date).toISOString().split('T')[0] : '',
        from: d.openTime || '09:00',
        to: d.closeTime || '22:00'
      })));
    }
  }, [specialDaysData]);

  const updateParent = (next) => {
    if (onSpecialDaysChange) {
      onSpecialDaysChange(next.map(d => ({
        ...d,
        openTime: d.from,
        closeTime: d.to
      })));
    }
  };

  const remove = (id) => {
    const next = days.filter(x => x._id !== id);
    setDays(next);
    updateParent(next);
  };
  
  const add = () => {
    const next = [...days, { _id: Date.now().toString(), date: '', reason: '', open: false, from: '09:00', to: '22:00' }];
    setDays(next);
    updateParent(next);
  };
  
  const update = (id, key, val) => {
    const next = days.map(x => x._id === id ? { ...x, [key]: val } : x);
    setDays(next);
    updateParent(next);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-border/50 pb-3">
        <h2 className="text-lg font-bold text-text-primary">الأيام الاستثنائية</h2>
        <button onClick={add} className="flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary border border-primary/20 rounded-xl text-sm font-medium hover:bg-primary/20 transition-colors cursor-pointer border-none">
          <Plus className="w-4 h-4" />إضافة يوم
        </button>
      </div>
      <div className="space-y-3">
        {days.map(day => (
          <div key={day._id} className="flex flex-wrap items-center gap-3 p-4 bg-bg-dark/50 rounded-xl border border-border/30 group">
            <input type="date" value={day.date} onChange={e => update(day._id, 'date', e.target.value)}
              className="bg-bg-card border border-border/50 rounded-lg px-3 py-1.5 text-sm text-text-primary outline-none focus:border-primary"
              dir="ltr"
            />
            <input value={day.reason} onChange={e => update(day._id, 'reason', e.target.value)} placeholder="السبب"
              className="flex-1 min-w-[120px] bg-transparent border-b border-border/50 focus:border-primary outline-none text-sm text-text-primary py-1 transition-all"
            />
            
            <button onClick={() => update(day._id, 'open', !day.open)} className="border-none bg-transparent cursor-pointer">
              {day.open
                ? <ToggleRight className="w-8 h-8 text-primary" />
                : <ToggleLeft className="w-8 h-8 text-text-muted" />}
            </button>
            <span className={`text-xs font-medium px-2 py-1 rounded-md ${day.open ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger'}`}>
              {day.open ? 'مفتوح' : 'مغلق'}
            </span>

            {day.open && (
              <div className="flex items-center gap-2 text-sm" dir="ltr">
                <input
                  type="time" value={day.from}
                  onChange={e => update(day._id, 'from', e.target.value)}
                  className="bg-bg-dark border border-border/50 rounded-lg px-2 py-1 text-text-primary outline-none focus:border-primary"
                />
                <span className="text-text-muted">-</span>
                <input
                  type="time" value={day.to}
                  onChange={e => update(day._id, 'to', e.target.value)}
                  className="bg-bg-dark border border-border/50 rounded-lg px-2 py-1 text-text-primary outline-none focus:border-primary"
                />
              </div>
            )}

            <button onClick={() => remove(day._id)} className="p-1.5 text-danger hover:bg-danger/10 rounded-lg border-none bg-transparent cursor-pointer opacity-0 group-hover:opacity-100 transition-all">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
        {days.length === 0 && (
          <div className="text-center py-10 text-text-muted text-sm">
            <CalendarOff className="w-12 h-12 mx-auto mb-2 opacity-20" />
            لا توجد أيام استثنائية مضافة
          </div>
        )}
      </div>
    </div>
  );
};

// ── Main Page ──────────────────────────────────────────────────────────────────
const SettingsPage = () => {
  const [activeTab, setActiveTab] = useState('shop_info');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // States for forms
  const [formData, setFormData] = useState({});
  const [scheduleData, setScheduleData] = useState({});
  const [servicesData, setServicesData] = useState([]);
  const [specialDaysData, setSpecialDaysData] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [settingsRes, scheduleRes, servicesRes, specialDaysRes] = await Promise.all([
        axiosInstance.get('/settings/admin'),
        axiosInstance.get('/schedule/weekly'),
        axiosInstance.get('/services'),
        axiosInstance.get('/schedule/special-days')
      ]);
      setFormData(settingsRes.data.data);
      setScheduleData(scheduleRes.data.data);
      setServicesData(servicesRes.data.data);
      setSpecialDaysData(specialDaysRes.data.data);
    } catch (err) {
      console.error('Failed to load settings data', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveAll = async () => {
    setSaving(true);
    try {
      // Basic Settings Update
      await axiosInstance.put('/settings', formData);
      
      // Schedule Update
      if (scheduleData?.weeklyHours) {
        await axiosInstance.put('/schedule/weekly', { weeklyHours: scheduleData.weeklyHours });
      }

      // Handle Special Days Update
      const originalSpecialDays = await axiosInstance.get('/schedule/special-days').then(res => res.data.data);
      const originalSDIds = originalSpecialDays.map(sd => sd._id);
      const currentSDIds = specialDaysData.map(sd => sd._id);
      const deletedSDIds = originalSDIds.filter(id => !currentSDIds.includes(id));

      for (const id of deletedSDIds) {
        await axiosInstance.delete(`/schedule/special-days/${id}`).catch(console.error);
      }

      for (const sd of specialDaysData) {
        if (!sd.date) continue; // skip empty days
        if (sd._id.length > 10 && sd._id.startsWith('17')) { // temp ID checking creation
          const { _id, ...newSd } = sd;
          await axiosInstance.post('/schedule/special-days', newSd).catch(console.error);
        } else {
          // Special Days in Backend only support Creation and Deletion natively. But logically if it was updated... we'd need a PUT route.
          // Since there is no PUT /api/schedule/special-days/:id, we delete existing and recreate.
          await axiosInstance.delete(`/schedule/special-days/${sd._id}`).catch(console.error);
          const { _id, ...updatedSd } = sd;
          await axiosInstance.post('/schedule/special-days', updatedSd).catch(console.error);
        }
      }

      // Identify Deleted Services
      const originalServices = await axiosInstance.get('/services').then(res => res.data.data);
      const originalIds = originalServices.map(s => s._id);
      const currentIds = servicesData.map(s => s._id);
      const deletedIds = originalIds.filter(id => !currentIds.includes(id));
      
      // Delete removed services
      for (const id of deletedIds) {
        await axiosInstance.delete(`/services/${id}`).catch(console.error);
      }

      // Services Update (Create/Update differences)
      for (const service of servicesData) {
        if (service._id.length > 10 && service._id.startsWith('17')) {
          // newly added (has long dummy timestamp id length)
          const { _id, ...newService } = service;
          await axiosInstance.post('/services', newService).catch(console.error);
        } else {
          // existing
          await axiosInstance.put(`/services/${service._id}`, service).catch(console.error);
        }
      }

      alert('تم حفظ جميع الإعدادات بنجاح!');
      fetchData(); // reload fresh ID instances
    } catch (err) {
      console.error('Failed to save settings:', err);
      alert('حدث خطأ أثناء حفظ الإعدادات');
    } finally {
      setSaving(false);
    }
  };

  const tabs = [
    { id: 'shop_info',     label: 'معلومات المحل',   icon: Store },
    { id: 'working_hours', label: 'أوقات العمل',     icon: Store }, // Changed from Clock to Store temporarily if Clock unused 
    { id: 'special_days',  label: 'الأيام الاستثنائية', icon: CalendarOff },
    { id: 'services',      label: 'إدارة الخدمات',   icon: Scissors },
    { id: 'contact',       label: 'بيانات التواصل',  icon: Phone },
    { id: 'notifications', label: 'الإشعارات',       icon: Bell },
    { id: 'security',      label: 'الأمان',          icon: ShieldCheck },
    { id: 'appearance',    label: 'المظهر',          icon: Palette },
    { id: 'backup',        label: 'النسخ الاحتياطي', icon: DatabaseBackup },
  ];

  const renderContent = () => {
    if (loading) return <div className="p-8 text-center text-text-muted">جاري تحميل البيانات...</div>;

    switch (activeTab) {
      case 'working_hours': 
        return <WorkingHoursTab 
          scheduleData={scheduleData} 
          onScheduleChange={(weeklyHours) => setScheduleData(prev => ({ ...prev, weeklyHours }))} 
        />;
      case 'special_days':  
        return <SpecialDaysTab 
          specialDaysData={specialDaysData}
          onSpecialDaysChange={setSpecialDaysData}
        />;
      case 'services':      
        return <ServicesTab 
          servicesData={servicesData} 
          onServicesChange={setServicesData} 
        />;
      case 'contact':       
        return <ContactTab 
          contactData={formData.contactChannels}
          onContactChange={(contactChannels) => setFormData(prev => ({ ...prev, contactChannels }))}
        />;
      case 'notifications': 
        return <NotificationsTab 
          notificationsData={formData.notifications}
          onNotificationsChange={(notifications) => setFormData(prev => ({ ...prev, notifications }))}
        />;
      case 'security':      return <SecurityTab />;
      case 'appearance':    
        return <AppearanceTab 
          appearanceData={{
            primaryColor: formData.primaryColor,
            darkMode: formData.darkMode,
            language: formData.language
          }}
          onAppearanceChange={(data) => setFormData(prev => ({ ...prev, ...data }))}
        />;
      case 'backup':        return <BackupTab />;
      default: return (
        <div className="space-y-6">
          <h2 className="text-lg font-bold text-text-primary border-b border-border/50 pb-3">المعلومات الأساسية</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Field label="اسم المحل">
              <Input 
                value={formData.shopName || ''} 
                onChange={e => setFormData(prev => ({ ...prev, shopName: e.target.value }))}
              />
            </Field>
            {/* Added a temporary slot for description if needed in API later */}
            <Field label="وصف قصير" className="md:col-span-2">
              <textarea rows="3"
                value={formData.shopDescription || 'أفضل صالون حلاقة في المدينة'}
                onChange={e => setFormData(prev => ({ ...prev, shopDescription: e.target.value }))}
                className="w-full bg-bg-dark border border-border/50 rounded-xl py-2.5 px-4 text-sm text-text-primary focus:border-primary outline-none transition-all resize-none"
              />
            </Field>
          </div>
        </div>
      );
    }
  };

  return (
    <div className="flex flex-col" style={{ height: 'calc(100vh - 8rem)' }}>
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 shrink-0">
        <div>
          <h1 className="text-2xl font-black text-text-primary">الإعدادات العامة</h1>
          <p className="text-text-secondary text-sm">تكوين وتخصيص النظام</p>
        </div>
        <button 
          onClick={handleSaveAll}
          disabled={loading || saving}
          className="px-6 py-2.5 bg-primary text-bg-dark rounded-xl font-bold text-sm hover:bg-primary-dark transition-colors shadow-lg shadow-primary/20 cursor-pointer flex items-center justify-center gap-2 w-full sm:w-auto border-none disabled:opacity-50"
        >
          {saving ? 'جاري الحفظ...' : <><Save className="w-4 h-4" />حفظ التغييرات</>}
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 flex-1 min-h-0">
        {/* Tab Sidebar */}
        <div className="w-full lg:w-56 shrink-0 overflow-y-auto no-scrollbar space-y-1">
          {tabs.map(tab => (
            <TabButton key={tab.id} active={activeTab === tab.id} icon={tab.icon} label={tab.label} onClick={() => setActiveTab(tab.id)} />
          ))}
        </div>

        {/* Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.15 }}
          className="flex-1 bg-bg-card border border-border/30 rounded-2xl p-6 overflow-y-auto min-h-0"
        >
          {renderContent()}
        </motion.div>
      </div>
    </div>
  );
};

export default SettingsPage;
