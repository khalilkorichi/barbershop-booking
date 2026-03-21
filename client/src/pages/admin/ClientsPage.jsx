import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, UserPlus, Filter, MoreVertical, Phone, CalendarDays, Star } from 'lucide-react';
import axiosInstance from '../../services/api';

const ClientsPage = () => {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const fetchClients = async () => {
    try {
      setLoading(true);
      const res = await axiosInstance.get('/clients');
      if (res.data.success) {
        setClients(res.data.data);
      }
    } catch (error) {
      console.error('Failed to fetch clients:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClients();
  }, []);

  const filteredClients = clients.filter(client => {
    if (search && !client.name.toLowerCase().includes(search.toLowerCase()) && !client.phone.includes(search)) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h1 className="text-2xl font-black text-text-primary">إدارة العملاء</h1>
          <p className="text-text-secondary text-sm">قاعدة بيانات العملاء وسجل الزيارات ({clients.length} عميل)</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
          {/* Search */}
          <div className="relative w-full sm:w-64">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input 
              type="text"
              placeholder="ابحث بالاسم أو رقم الهاتف..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-bg-card border border-border/50 rounded-xl py-2 pr-10 pl-4 text-sm text-text-primary focus:border-primary outline-none transition-all placeholder:text-text-muted/60"
            />
          </div>

          <button className="px-4 py-2 bg-primary text-bg-dark rounded-xl font-medium text-sm hover:bg-primary-dark transition-colors shadow-lg shadow-primary/20 cursor-pointer flex items-center justify-center gap-2 shrink-0">
            <UserPlus className="w-4 h-4" />
            إضافة عميل
          </button>
        </div>
      </div>

      {/* Clients Table */}
      <div className="bg-bg-card border border-border/30 rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto min-h-[400px]">
          <table className="w-full text-right border-collapse">
            <thead className="bg-bg-card-hover/50">
              <tr className="text-text-muted text-sm border-b border-border/50">
                <th className="py-4 px-6 font-medium whitespace-nowrap">اسم العميل</th>
                <th className="py-4 px-6 font-medium whitespace-nowrap">رقم الهاتف</th>
                <th className="py-4 px-6 font-medium whitespace-nowrap text-center">إجمالي الزيارات</th>
                <th className="py-4 px-6 font-medium whitespace-nowrap">آخر زيارة</th>
                <th className="py-4 px-6 font-medium whitespace-nowrap">تاريخ التسجيل</th>
                <th className="py-4 px-6 font-medium whitespace-nowrap text-center">إجراءات</th>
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
              ) : filteredClients.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-12 text-center text-text-muted">
                    <Star className="w-12 h-12 mx-auto mb-3 opacity-20" />
                    لا يوجد عملاء يطابقون بحثك
                  </td>
                </tr>
              ) : (
                filteredClients.map((client) => (
                  <motion.tr 
                    key={client._id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-text-primary text-sm hover:bg-white/[0.02] transition-colors group"
                  >
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary-dark to-primary flex items-center justify-center text-bg-dark font-black shrink-0">
                          {client.name.charAt(0)}
                        </div>
                        <div className="font-bold text-text-primary">{client.name}</div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2 text-text-secondary" dir="ltr">
                        {client.phone}
                        <Phone className="w-3.5 h-3.5 opacity-50" />
                      </div>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-bg-dark border border-border/50 font-bold text-primary">
                        {client.totalVisits || 0}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-text-secondary">
                      {client.lastVisit ? new Date(client.lastVisit).toLocaleDateString('ar-EG', { year: 'numeric', month: 'short', day: 'numeric' }) : 'لا توجد زيارات'}
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2 text-text-muted text-xs">
                        <CalendarDays className="w-3.5 h-3.5" />
                        {new Date(client.createdAt).toLocaleDateString('ar-EG')}
                      </div>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <button className="p-1.5 text-text-muted hover:text-primary rounded-md transition-colors border-none bg-transparent cursor-pointer opacity-0 group-hover:opacity-100 focus:opacity-100">
                        <MoreVertical className="w-4 h-4" />
                      </button>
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

export default ClientsPage;
