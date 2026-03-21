import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  Filter, 
  CheckCircle, 
  XOctagon, 
  MoreVertical,
  CalendarDays,
  Clock
} from 'lucide-react';
import axiosInstance from '../../services/api';
import { useSocketContext } from '../../context/SocketContext';

const StatusBadge = ({ status }) => {
  const styles = {
    pending: 'bg-primary/10 text-primary border-primary/20',
    confirmed: 'bg-success/10 text-success border-success/20',
    completed: 'bg-text-muted/10 text-text-muted border-text-muted/20',
    cancelled: 'bg-danger/10 text-danger border-danger/20',
  };

  const labels = {
    pending: 'قيد الانتظار',
    confirmed: 'مؤكد',
    completed: 'مكتمل',
    cancelled: 'ملغى',
  };

  return (
    <span className={`px-2.5 py-1 rounded-md text-xs font-medium border ${styles[status]}`}>
      {labels[status]}
    </span>
  );
};

const AppointmentsPage = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const socket = useSocketContext();

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      const res = await axiosInstance.get('/appointments/admin');
      if (res.data.success) {
        setAppointments(res.data.data);
      }
    } catch (error) {
      console.error('Failed to fetch appointments:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();

    if (socket) {
      socket.on('bookingUpdate', fetchAppointments);
      return () => socket.off('bookingUpdate', fetchAppointments);
    }
  }, [socket]);

  const updateStatus = async (id, newStatus) => {
    try {
      await axiosInstance.put(`/appointments/${id}/status`, { status: newStatus });
      fetchAppointments();
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const filteredAppointments = appointments.filter(app => {
    if (filter !== 'all' && app.status !== filter) return false;
    if (search && !app.clientName.toLowerCase().includes(search.toLowerCase()) && !app.clientPhone.includes(search)) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h1 className="text-2xl font-black text-text-primary">إدارة المواعيد</h1>
          <p className="text-text-secondary text-sm">إدارة الحجوزات ومتابعة الحالات</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
          {/* Search */}
          <div className="relative w-full sm:w-64 relative">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input 
              type="text"
              placeholder="ابحث بالاسم أو الرقم..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-bg-card border border-border/50 rounded-xl py-2 pr-10 pl-4 text-sm text-text-primary focus:border-primary outline-none transition-all placeholder:text-text-muted/60"
            />
          </div>

          {/* Filter */}
          <div className="flex bg-bg-card border border-border/50 rounded-xl p-1 shrink-0 overflow-x-auto">
            {['all', 'pending', 'confirmed', 'completed', 'cancelled'].map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all cursor-pointer border-none whitespace-nowrap ${
                  filter === f 
                    ? 'bg-primary/20 text-primary' 
                    : 'text-text-muted hover:text-text-primary bg-transparent'
                }`}
              >
                {f === 'all' ? 'الكل' : 
                 f === 'pending' ? 'بانتظار التأكيد' :
                 f === 'confirmed' ? 'المؤكدة' :
                 f === 'completed' ? 'المكتملة' : 'الملغاة'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Appointments List */}
      <div className="bg-bg-card border border-border/30 rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto min-h-[400px]">
          <table className="w-full text-right border-collapse">
            <thead className="bg-bg-card-hover/50">
              <tr className="text-text-muted text-sm border-b border-border/50">
                <th className="py-4 px-6 font-medium whitespace-nowrap">العميل</th>
                <th className="py-4 px-6 font-medium whitespace-nowrap">الخدمة</th>
                <th className="py-4 px-6 font-medium whitespace-nowrap">التاريخ والوقت</th>
                <th className="py-4 px-6 font-medium whitespace-nowrap">السعر</th>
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
              ) : filteredAppointments.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-12 text-center text-text-muted">
                    <CalendarDays className="w-12 h-12 mx-auto mb-3 opacity-20" />
                    لا توجد مواعيد تطابق بحثك حالياً  
                  </td>
                </tr>
              ) : (
                filteredAppointments.map((app) => (
                  <motion.tr 
                    key={app._id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-text-primary text-sm hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="py-4 px-6">
                      <div className="font-medium text-text-primary">{app.clientName}</div>
                      <div className="text-xs text-text-muted mt-0.5" dir="ltr">{app.clientPhone}</div>
                    </td>
                    <td className="py-4 px-6 text-text-secondary max-w-[200px] truncate" title={app.services.map(s => s.name).join(', ')}>
                      {app.services.map(s => s.name).join(', ')}
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2 text-text-primary">
                        <CalendarDays className="w-4 h-4 text-primary" />
                        {new Date(app.date).toLocaleDateString('ar-EG', { weekday: 'long', month: 'short', day: 'numeric' })}
                      </div>
                      <div className="flex items-center gap-2 text-text-muted text-xs mt-1">
                        <Clock className="w-3.5 h-3.5" />
                        {app.timeSlot}
                      </div>
                    </td>
                    <td className="py-4 px-6 font-medium text-primary">
                      {app.totalPrice} دج
                    </td>
                    <td className="py-4 px-6">
                      <StatusBadge status={app.status} />
                    </td>
                    <td className="py-4 px-6 py-3 px-4">
                      <div className="flex items-center gap-2">
                        {app.status === 'pending' && (
                          <>
                            <button 
                              onClick={() => updateStatus(app._id, 'confirmed')}
                              className="p-1.5 text-success hover:bg-success/10 rounded-md transition-colors border-none bg-transparent cursor-pointer"
                              title="تأكيد الموعد"
                            >
                              <CheckCircle className="w-4 h-4" />
                            </button>
                            <button 
                              onClick={() => updateStatus(app._id, 'cancelled')}
                              className="p-1.5 text-danger hover:bg-danger/10 rounded-md transition-colors border-none bg-transparent cursor-pointer"
                              title="إلغاء الموعد"
                            >
                              <XOctagon className="w-4 h-4" />
                            </button>
                          </>
                        )}
                         {app.status === 'confirmed' && (
                           <button 
                             onClick={() => updateStatus(app._id, 'completed')}
                             className="p-1.5 text-text-muted hover:text-text-primary hover:bg-bg-dark rounded-md transition-colors border-none bg-transparent cursor-pointer text-xs font-medium"
                             title="تعليم كمكتمل"
                           >
                              اكتمل
                           </button>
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

export default AppointmentsPage;
