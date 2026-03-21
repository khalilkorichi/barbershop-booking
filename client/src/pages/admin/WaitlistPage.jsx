import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, UserPlus, CheckCircle, Trash2, Clock, Users, CalendarDays, MoreVertical, ListChecks } from 'lucide-react';
import axiosInstance from '../../services/api';
import { useSocketContext } from '../../context/SocketContext';

const WaitlistPage = () => {
  const [waitlist, setWaitlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const socket = useSocketContext();

  const fetchWaitlist = async () => {
    try {
      setLoading(true);
      const res = await axiosInstance.get('/waitlist/admin');
      if (res.data.success) {
        setWaitlist(res.data.data);
      }
    } catch (error) {
      console.error('Failed to fetch waitlist:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWaitlist();

    if (socket) {
      socket.on('waitlistUpdate', fetchWaitlist);
      return () => socket.off('waitlistUpdate', fetchWaitlist);
    }
  }, [socket]);

  const updateStatus = async (id, status) => {
    try {
      await axiosInstance.put(`/waitlist/${id}/status`, { status });
      fetchWaitlist();
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const filteredWaitlist = waitlist.filter(item => {
    if (search && !item.clientName.toLowerCase().includes(search.toLowerCase()) && !item.clientPhone.includes(search)) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h1 className="text-2xl font-black text-text-primary">قائمة الانتظار</h1>
          <p className="text-text-secondary text-sm">أدر العملاء المنتظرين في الطابور اليوم</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
          {/* Search */}
          <div className="relative w-full sm:w-64">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input 
              type="text"
              placeholder="ابحث في الطابور..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-bg-card border border-border/50 rounded-xl py-2 pr-10 pl-4 text-sm text-text-primary focus:border-primary outline-none transition-all placeholder:text-text-muted/60"
            />
          </div>

          <button className="px-4 py-2 bg-primary text-bg-dark rounded-xl font-medium text-sm hover:bg-primary-dark transition-colors shadow-lg shadow-primary/20 cursor-pointer flex items-center justify-center gap-2">
            <UserPlus className="w-4 h-4" />
            عميل جديد
          </button>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-bg-card border border-border/30 rounded-2xl p-6 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
            <Users className="w-6 h-6 text-primary" />
          </div>
          <div>
            <p className="text-text-secondary text-sm font-medium">العدد الحالي</p>
            <h3 className="text-2xl font-black text-text-primary">{waitlist.filter(w => w.status === 'waiting').length} عملاء</h3>
          </div>
        </div>
        <div className="bg-bg-card border border-border/30 rounded-2xl p-6 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-warning/10 flex items-center justify-center shrink-0">
            <Clock className="w-6 h-6 text-warning" />
          </div>
          <div>
            <p className="text-text-secondary text-sm font-medium">وقت الانتظار المتوقع</p>
            <h3 className="text-2xl font-black text-text-primary text-warning">~ 45 دقيقة</h3>
          </div>
        </div>
        <div className="bg-bg-card border border-border/30 rounded-2xl p-6 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-success/10 flex items-center justify-center shrink-0">
            <CheckCircle className="w-6 h-6 text-success" />
          </div>
          <div>
            <p className="text-text-secondary text-sm font-medium">تم خدمتهم اليوم</p>
            <h3 className="text-2xl font-black text-text-primary">{waitlist.filter(w => w.status === 'served').length} عميل</h3>
          </div>
        </div>
      </div>

      {/* Waitlist Table */}
      <div className="bg-bg-card border border-border/30 rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto min-h-[400px]">
          <table className="w-full text-right border-collapse">
            <thead className="bg-bg-card-hover/50">
              <tr className="text-text-muted text-sm border-b border-border/50">
                <th className="py-4 px-6 font-medium whitespace-nowrap w-24">الترتيب</th>
                <th className="py-4 px-6 font-medium whitespace-nowrap">العميل</th>
                <th className="py-4 px-6 font-medium whitespace-nowrap">الخدمات المطلوبة</th>
                <th className="py-4 px-6 font-medium whitespace-nowrap">وقت الانضمام</th>
                <th className="py-4 px-6 font-medium whitespace-nowrap">الحالة</th>
                <th className="py-4 px-6 font-medium whitespace-nowrap">إجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/20">
              {loading ? (
                <tr>
                  <td colSpan="6" className="py-12 text-center text-text-muted">
                    <div className="flex flex-col items-center justify-center gap-3">
                      <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                      جاري التحميل...
                    </div>
                  </td>
                </tr>
              ) : filteredWaitlist.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-12 text-center text-text-muted">
                    <ListChecks className="w-12 h-12 mx-auto mb-3 opacity-20" />
                    لا يوجد عملاء في قائمة الانتظار حالياً
                  </td>
                </tr>
              ) : (
                filteredWaitlist.map((item, index) => (
                  <motion.tr 
                    key={item._id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className={`text-sm hover:bg-white/[0.02] transition-colors ${item.status === 'served' || item.status === 'cancelled' ? 'opacity-50' : ''}`}
                  >
                    <td className="py-4 px-6 font-black text-lg text-primary">
                      #{index + 1}
                    </td>
                    <td className="py-4 px-6">
                      <div className="font-medium text-text-primary">{item.clientName}</div>
                      <div className="text-xs text-text-muted mt-0.5" dir="ltr">{item.clientPhone}</div>
                    </td>
                    <td className="py-4 px-6 text-text-secondary max-w-[200px] truncate" title={item.preferredServices.join(', ')}>
                      {item.preferredServices.length > 0 ? item.preferredServices.join(', ') : 'غير محدد'}
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2 text-text-primary">
                        <Clock className="w-4 h-4 text-primary" />
                        {new Date(item.joinedAt).toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`px-2.5 py-1 rounded-md text-xs font-medium border ${
                        item.status === 'waiting' ? 'bg-warning/10 text-warning border-warning/20' : 
                        item.status === 'served' ? 'bg-success/10 text-success border-success/20' : 
                        'bg-danger/10 text-danger border-danger/20'
                      }`}>
                        {item.status === 'waiting' ? 'في الانتظار' : item.status === 'served' ? 'تمت الخدمة' : 'ملغى'}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        {item.status === 'waiting' && (
                          <>
                            <button 
                              onClick={() => updateStatus(item._id, 'served')}
                              className="px-3 py-1.5 text-xs font-medium text-bg-dark bg-success hover:bg-success/90 rounded-md transition-colors border-none cursor-pointer"
                            >
                              بدء الخدمة
                            </button>
                            <button 
                              onClick={() => updateStatus(item._id, 'cancelled')}
                              className="p-1.5 text-danger hover:bg-danger/10 rounded-md transition-colors border-none bg-transparent cursor-pointer"
                              title="إلغاء وإزالة"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </>
                        )}
                        <div className="w-px h-4 bg-border/50 mx-1"></div>
                        <button className="p-1.5 text-text-muted hover:text-primary rounded-md transition-colors border-none bg-transparent cursor-pointer">
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default WaitlistPage;
