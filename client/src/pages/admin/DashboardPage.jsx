import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  CalendarCheck, 
  TrendingUp, 
  Clock,
  ArrowUpRight,
  MoreVertical,
  Scissors,
  X
} from 'lucide-react';
import axiosInstance from '../../services/api';

const StatCard = ({ title, value, icon: Icon, trend, trendUp }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="bg-bg-card border border-border/30 rounded-2xl p-6 shadow-sm hover:border-primary/30 transition-all duration-300 group"
  >
    <div className="flex justify-between items-start mb-4">
      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
        <Icon className="w-6 h-6 text-primary" />
      </div>
      <div className={`flex items-center gap-1 text-sm font-medium ${trendUp ? 'text-success' : 'text-danger'}`}>
        {trend}
        <ArrowUpRight className={`w-4 h-4 ${!trendUp && 'rotate-90'}`} />
      </div>
    </div>
    <div>
      <h3 className="text-text-secondary text-sm font-medium mb-1">{title}</h3>
      <p className="text-2xl font-black text-text-primary">{value}</p>
    </div>
  </motion.div>
);

const DashboardPage = () => {
  const [stats, setStats] = useState({
    todayAppointments: 0,
    activeClients: 0,
    dailyRevenue: 0,
    waitingList: 0
  });
  const [loading, setLoading] = useState(true);

  const [upcoming, setUpcoming] = useState([]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const [overviewRes, clientsRes, waitlistRes, appointmentsRes] = await Promise.all([
          axiosInstance.get('/analytics/overview'),
          axiosInstance.get('/clients'),
          axiosInstance.get('/waitlist/admin'),
          axiosInstance.get('/appointments')
        ]);

        setStats(prev => ({
          ...prev,
          todayAppointments: overviewRes.data?.data?.today || 0,
          activeClients: clientsRes.data?.data?.length || 0,
          waitingList: waitlistRes.data?.data?.length || 0,
          dailyRevenue: 0 // Require finance API updates
        }));

        if (appointmentsRes.data?.data) {
          // Get upcoming appointments (pending or confirmed)
          const futureApps = appointmentsRes.data.data.filter(
            app => app.status === 'pending' || app.status === 'confirmed'
          ).slice(0, 5);
          setUpcoming(futureApps);
        }

      } catch (err) {
        console.error('Failed to fetch dashboard stats:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[50vh]">
        <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-black text-text-primary">نظرة عامة</h1>
          <p className="text-text-secondary text-sm">مرحباً بك مجدداً، إليك ملخص نشاط اليوم</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-bg-card border border-border text-text-primary rounded-xl font-medium text-sm hover:bg-border transition-colors cursor-pointer">
            تحميل التقرير
          </button>
          <button className="px-4 py-2 bg-primary text-bg-dark rounded-xl font-medium text-sm hover:bg-primary-dark transition-colors shadow-lg shadow-primary/20 cursor-pointer flex items-center gap-2">
            <Scissors className="w-4 h-4" />
            حجز جديد
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="مواعيد اليوم" 
          value={stats.todayAppointments} 
          icon={CalendarCheck} 
          trend="+12%" 
          trendUp={true} 
        />
        <StatCard 
          title="العملاء النشطين" 
          value={stats.activeClients} 
          icon={Users} 
          trend="+5%" 
          trendUp={true} 
        />
        <StatCard 
          title="الدخل اليومي" 
          value={`${stats.dailyRevenue} دج`} 
          icon={TrendingUp} 
          trend="-2%" 
          trendUp={false} 
        />
        <StatCard 
          title="قائمة الانتظار" 
          value={stats.waitingList} 
          icon={Clock} 
          trend="مستقر" 
          trendUp={true} 
        />
      </div>

      {/* Recent Activity & Upcoming Appointments */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Upcoming Appointments Table */}
        <div className="lg:col-span-2 bg-bg-card border border-border/30 rounded-2xl p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-text-primary">المواعيد القادمة</h2>
            <button className="text-primary text-sm hover:text-primary-dark font-medium cursor-pointer bg-transparent border-none">
              عرض الكل
            </button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-right border-collapse">
              <thead>
                <tr className="text-text-muted text-sm border-b border-border/50">
                  <th className="pb-3 font-medium">العميل</th>
                  <th className="pb-3 font-medium">الخدمة</th>
                  <th className="pb-3 font-medium">الوقت</th>
                  <th className="pb-3 font-medium">الحالة</th>
                  <th className="pb-3 font-medium w-10"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/20">
                {upcoming.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="py-8 text-center text-text-muted">
                      لا يوجد مواعيد قادمة حالياً.
                    </td>
                  </tr>
                ) : (
                  upcoming.map(app => (
                    <tr key={app._id} className="text-text-primary text-sm hover:bg-white/5 transition-colors">
                      <td className="py-4 font-medium">{app.clientFirstName} {app.clientLastName}</td>
                      <td className="py-4 text-text-secondary">
                        {app.services?.map(s => s.name).join(', ') || 'خدمة غير معروفة'}
                      </td>
                      <td className="py-4">{app.timeSlot}</td>
                      <td className="py-4">
                        <span className={`px-2.5 py-1 rounded-md text-xs font-medium border ${
                          app.status === 'confirmed' 
                            ? 'bg-success/10 text-success border-success/20' 
                            : 'bg-primary/10 text-primary border-primary/20'
                        }`}>
                          {app.status === 'confirmed' ? 'مؤكد' : 'قيد الانتظار'}
                        </span>
                      </td>
                      <td className="py-4 text-center">
                        <button className="p-1 hover:bg-border rounded text-text-muted cursor-pointer border-none bg-transparent">
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions / Activity Log */}
        <div className="bg-bg-card border border-border/30 rounded-2xl p-6">
          <h2 className="text-lg font-bold text-text-primary mb-6">نشاطات حديثة</h2>
          <div className="space-y-6 relative before:absolute before:inset-0 before:ml-4 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent pr-4">
            
            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-8 h-8 rounded-full border border-bg-dark bg-success text-bg-dark shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm relative z-10 mr-[-2.25rem] self-start mt-1">
                <CalendarCheck className="w-4 h-4" />
              </div>
              <div className="w-[calc(100%-3rem)] bg-bg-dark/50 p-4 rounded-xl border border-border/50">
                <div className="flex items-center justify-between mb-1">
                  <div className="font-bold text-text-primary text-sm">حجز جديد</div>
                  <time className="text-xs text-text-muted">منذ 5 د</time>
                </div>
                <div className="text-text-secondary text-xs">حجز العميل محمد علي موعداً لقص الشعر.</div>
              </div>
            </div>

            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-8 h-8 rounded-full border border-bg-dark bg-danger text-bg-dark shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm relative z-10 mr-[-2.25rem] self-start mt-1">
                <X className="w-4 h-4" />
              </div>
              <div className="w-[calc(100%-3rem)] bg-bg-dark/50 p-4 rounded-xl border border-border/50">
                <div className="flex items-center justify-between mb-1">
                  <div className="font-bold text-text-primary text-sm">إلغاء موعد</div>
                  <time className="text-xs text-text-muted">منذ 22 د</time>
                </div>
                <div className="text-text-secondary text-xs">ألغى ياسر الحجز المجدول الساعة 5 مساءً.</div>
              </div>
            </div>

            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-8 h-8 rounded-full border border-bg-dark bg-primary text-bg-dark shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm relative z-10 mr-[-2.25rem] self-start mt-1">
                <Users className="w-4 h-4" />
              </div>
              <div className="w-[calc(100%-3rem)] bg-bg-dark/50 p-4 rounded-xl border border-border/50">
                <div className="flex items-center justify-between mb-1">
                  <div className="font-bold text-text-primary text-sm">عميل جديد</div>
                  <time className="text-xs text-text-muted">منذ ساعة</time>
                </div>
                <div className="text-text-secondary text-xs">تم تسجيل حساب جديد للعميل طارق.</div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default DashboardPage;
