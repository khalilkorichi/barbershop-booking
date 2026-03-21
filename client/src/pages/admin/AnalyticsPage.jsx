import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Legend, PieChart, Pie, Cell
} from 'recharts';
import { Download, TrendingUp } from 'lucide-react';
import axiosInstance from '../../services/api';

const COLORS = ['#D4AF37', '#F9E596', '#A5801A', '#EF4444', '#3B82F6', '#10B981', '#8B5CF6'];
const MONTH_NAMES = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

const AnalyticsPage = () => {
  const [timeRange, setTimeRange] = useState('year');
  const [loading, setLoading] = useState(true);
  
  const [overview, setOverview] = useState(null);
  const [monthlyBookings, setMonthlyBookings] = useState([]);
  const [busiestDays, setBusiestDays] = useState([]);
  const [busyHours, setBusyHours] = useState([]);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        setLoading(true);
        const [overviewRes, monthlyRes, daysRes, hoursRes] = await Promise.all([
          axiosInstance.get('/analytics/overview'),
          axiosInstance.get('/analytics/monthly-bookings'),
          axiosInstance.get('/analytics/busiest-days'),
          axiosInstance.get('/analytics/busy-hours')
        ]);

        if (overviewRes.data.success) setOverview(overviewRes.data.data);
        
        if (monthlyRes.data.success) {
          const formattedMonths = monthlyRes.data.data.map(item => ({
            name: MONTH_NAMES[item.month - 1],
            المواعيد: item.count
          }));
          setMonthlyBookings(formattedMonths);
        }

        if (daysRes.data.success) {
          const formattedDays = daysRes.data.data.map(item => ({
            name: item.day,
            value: item.count
          }));
          setBusiestDays(formattedDays);
        }

        if (hoursRes.data.success) {
          const formattedHours = hoursRes.data.data.map(item => ({
            name: item.hour,
            المواعيد: item.count
          }));
          // Sort hours chronologically for the bar chart
          formattedHours.sort((a, b) => parseInt(a.name) - parseInt(b.name));
          setBusyHours(formattedHours);
        }

      } catch (err) {
        console.error('Failed to fetch analytics:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, [timeRange]);

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-bg-card border border-border rounded-xl p-3 shadow-xl">
          <p className="font-bold text-text-primary mb-1">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm flex items-center gap-2">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }}></span>
              <span className="text-text-secondary">{entry.name}:</span>
              <span className="font-medium text-text-primary">{entry.value}</span>
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-black text-text-primary">التحليلات والتقارير</h1>
          <p className="text-text-secondary text-sm">إحصائيات الأداء ونمو المبيعات</p>
        </div>

        <div className="flex gap-3 w-full sm:w-auto">
          <select 
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="flex-1 sm:w-40 bg-bg-card border border-border/50 text-text-primary rounded-xl px-4 py-2 outline-none focus:border-primary text-sm cursor-pointer"
          >
            <option value="7days">آخر 7 أيام</option>
            <option value="30days">آخر 30 يوم</option>
            <option value="6months">آخر 6 أشهر</option>
            <option value="year">هذا العام</option>
          </select>

          <button className="px-4 py-2 bg-primary text-bg-dark rounded-xl font-medium text-sm hover:bg-primary-dark transition-colors shadow-lg shadow-primary/20 cursor-pointer flex items-center justify-center gap-2 shrink-0 border-none">
            <Download className="w-4 h-4" />
            PDF
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          <p className="text-text-muted">جاري تحميل البيانات...</p>
        </div>
      ) : (
        <>
          {/* Quick Stats Banner */}
          {overview && (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-bg-card border border-border/30 rounded-2xl p-4 flex flex-col">
                 <span className="text-text-secondary text-sm">حجوزات اليوم</span>
                 <span className="text-2xl font-black text-text-primary mt-1">{overview.today}</span>
              </div>
              <div className="bg-bg-card border border-border/30 rounded-2xl p-4 flex flex-col">
                 <span className="text-text-secondary text-sm">حجوزات الأسبوع</span>
                 <span className="text-2xl font-black text-primary mt-1">{overview.thisWeek}</span>
              </div>
              <div className="bg-bg-card border border-border/30 rounded-2xl p-4 flex flex-col">
                 <span className="text-text-secondary text-sm">حجوزات الشهر</span>
                 <span className="text-2xl font-black text-text-primary mt-1">{overview.thisMonth}</span>
              </div>
              <div className="bg-bg-card border border-border/30 rounded-2xl p-4 flex flex-col">
                 <span className="text-text-secondary text-sm">نسبة الإلغاء</span>
                 <span className="text-2xl font-black text-danger mt-1">{overview.cancellationRate}%</span>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Appointments Area Chart */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="lg:col-span-2 bg-bg-card border border-border/30 rounded-2xl p-6 shadow-sm"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-bold text-text-primary">نمو الحجوزات الشهري</h2>
              </div>
              <div className="h-[300px] w-full" dir="ltr">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={monthlyBookings} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorBookings" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2D313A" vertical={false} />
                    <XAxis dataKey="name" stroke="#9CA3AF" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#9CA3AF" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip content={<CustomTooltip />} />
                    <Area type="monotone" dataKey="المواعيد" stroke="#3B82F6" strokeWidth={3} fillOpacity={1} fill="url(#colorBookings)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            {/* Busiest Days Pie Chart */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-bg-card border border-border/30 rounded-2xl p-6 shadow-sm flex flex-col"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-bold text-text-primary">الأيام الأكثر ازدحاماً</h2>
              </div>
              <div className="h-[250px] w-full flex-1" dir="ltr">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={busiestDays}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                      stroke="none"
                    >
                      {busiestDays.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              
              {/* Custom Legend */}
              <div className="mt-4 grid grid-cols-2 gap-3">
                {busiestDays.slice(0, 6).map((item, index) => (
                  <div key={item.name} className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></span>
                    <span className="text-xs text-text-secondary">{item.name}</span>
                    <span className="text-xs font-bold text-text-primary ml-auto">{item.value}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Busy Hours Bar Chart */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-3 bg-bg-card border border-border/30 rounded-2xl p-6 shadow-sm"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-bold text-text-primary">أوقات الذروة (حسب الساعات)</h2>
              </div>
              <div className="h-[300px] w-full" dir="ltr">
                <ResponsiveContainer width="100%" height="100%">
                   <BarChart data={busyHours} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2D313A" vertical={false} />
                    <XAxis dataKey="name" stroke="#9CA3AF" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#9CA3AF" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip content={<CustomTooltip />} cursor={{fill: 'rgba(255,255,255,0.05)'}} />
                    <Bar name="المواعيد" dataKey="المواعيد" fill="#D4AF37" radius={[4, 4, 0, 0]} barSize={30}>
                      {busyHours.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#D4AF37' : '#EAB308'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

          </div>
        </>
      )}
    </div>
  );
};

export default AnalyticsPage;
