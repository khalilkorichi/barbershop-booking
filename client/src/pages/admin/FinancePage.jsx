import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  Download,
  CalendarDays,
  CreditCard,
  Wallet
} from 'lucide-react';

const FinanceCard = ({ title, amount, trend, isPositive, icon: Icon }) => (
  <div className="bg-bg-card border border-border/30 rounded-2xl p-6 shadow-sm">
    <div className="flex justify-between items-start mb-4">
      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
        <Icon className="w-6 h-6 text-primary" />
      </div>
      <div className={`flex items-center gap-1 text-sm font-medium ${isPositive ? 'text-success' : 'text-danger'}`}>
        {isPositive ? '+' : '-'}{Math.abs(trend)}%
        {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
      </div>
    </div>
    <div>
      <h3 className="text-text-secondary text-sm font-medium mb-1">{title}</h3>
      <p className="text-2xl font-black text-text-primary">
        <span className="text-primary mr-1">دج</span>{amount.toLocaleString()}
      </p>
    </div>
  </div>
);

const FinancePage = () => {
  const [dateRange, setDateRange] = useState('month');

  // Mock data for UI demonstration
  const transactions = [
    { id: 1, type: 'income', desc: 'حلاقة شعر ودقن - أحمد', amount: 45, date: '2023-10-24T14:30:00', method: 'cash' },
    { id: 2, type: 'income', desc: 'قص أطفال - خالد', amount: 25, date: '2023-10-24T15:15:00', method: 'card' },
    { id: 3, type: 'expense', desc: 'شراء أدوات حلاقة', amount: 120, date: '2023-10-24T10:00:00', method: 'transfer' },
    { id: 4, type: 'income', desc: 'باقة عريس - سامي', amount: 150, date: '2023-10-23T18:00:00', method: 'card' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-black text-text-primary">المالية</h1>
          <p className="text-text-secondary text-sm">نظرة عامة على الإيرادات والمصروفات</p>
        </div>

        <div className="flex gap-3 w-full sm:w-auto">
          <select 
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="flex-1 sm:w-40 bg-bg-card border border-border/50 text-text-primary rounded-xl px-4 py-2 outline-none focus:border-primary text-sm cursor-pointer"
          >
            <option value="today">اليوم</option>
            <option value="week">هذا الأسبوع</option>
            <option value="month">هذا الشهر</option>
            <option value="year">هذا العام</option>
          </select>

          <button className="px-4 py-2 bg-primary text-bg-dark rounded-xl font-medium text-sm hover:bg-primary-dark transition-colors shadow-lg shadow-primary/20 cursor-pointer flex items-center justify-center gap-2 shrink-0">
            <Download className="w-4 h-4" />
            تصدير
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <FinanceCard 
          title="إجمالي الإيرادات" 
          amount={12450} 
          trend={15.2} 
          isPositive={true} 
          icon={DollarSign} 
        />
        <FinanceCard 
          title="المصروفات" 
          amount={3200} 
          trend={4.1} 
          isPositive={false} 
          icon={Wallet} 
        />
        <FinanceCard 
          title="صافي الربح" 
          amount={9250} 
          trend={18.5} 
          isPositive={true} 
          icon={TrendingUp} 
        />
      </div>

      {/* Transactions List */}
      <div className="bg-bg-card border border-border/30 rounded-2xl overflow-hidden shadow-sm">
        <div className="p-6 border-b border-border/30 flex justify-between items-center">
          <h2 className="text-lg font-bold text-text-primary">أحدث المعاملات</h2>
          <button className="text-primary text-sm hover:text-primary-dark font-medium cursor-pointer bg-transparent border-none">
            عرض السجل كاملاً
          </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead className="bg-bg-card-hover/30">
              <tr className="text-text-muted text-sm border-b border-border/50">
                <th className="py-4 px-6 font-medium whitespace-nowrap">التفاصيل</th>
                <th className="py-4 px-6 font-medium whitespace-nowrap">التاريخ</th>
                <th className="py-4 px-6 font-medium whitespace-nowrap">طريقة الدفع</th>
                <th className="py-4 px-6 font-medium whitespace-nowrap text-left">المبلغ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/20">
              {transactions.map((tx) => (
                <motion.tr 
                  key={tx.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-text-primary text-sm hover:bg-white/[0.02] transition-colors"
                >
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                        tx.type === 'income' ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger'
                      }`}>
                        {tx.type === 'income' ? <TrendingUp className="w-5 h-5" /> : <TrendingDown className="w-5 h-5" />}
                      </div>
                      <span className="font-medium text-text-primary">{tx.desc}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-text-secondary">
                    <div className="flex items-center gap-2">
                      <CalendarDays className="w-4 h-4 opacity-70" />
                      {new Date(tx.date).toLocaleDateString('ar-EG', { month: 'short', day: 'numeric', hour: '2-digit', minute:'2-digit' })}
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className="flex items-center gap-1.5 text-text-muted">
                      {tx.method === 'card' ? <CreditCard className="w-4 h-4" /> : <DollarSign className="w-4 h-4" />}
                      {tx.method === 'cash' ? 'نقدي' : tx.method === 'card' ? 'بطاقة ائتمان' : 'تحويل'}
                    </span>
                  </td>
                  <td className={`py-4 px-6 font-bold text-left ${tx.type === 'income' ? 'text-success' : 'text-danger'}`}>
                    {tx.type === 'income' ? '+' : '-'}{tx.amount} دج
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default FinancePage;
