import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Calendar, Clock, Scissors } from 'lucide-react';
import { formatDate } from '../../utils/dateHelpers';

const BookingConfirm = ({ booking }) => {
  if (!booking) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', duration: 0.6 }}
      className="glass rounded-2xl p-8 text-center"
    >
      {/* Success Icon */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', delay: 0.2 }}
        className="w-20 h-20 mx-auto mb-6 rounded-full bg-success/15 flex items-center justify-center"
      >
        <CheckCircle className="w-10 h-10 text-success" />
      </motion.div>

      <h2 className="text-2xl font-black text-text-primary mb-2">
        تم الحجز بنجاح! 🎉
      </h2>
      <p className="text-text-secondary mb-8">
        موعدك محفوظ، يمكنك التواصل معنا للتأكيد
      </p>

      {/* Booking Details */}
      <div className="glass rounded-xl p-5 mb-6 text-right space-y-3">
        <div className="flex items-center gap-3 text-text-secondary">
          <Calendar className="w-5 h-5 text-primary" />
          <span className="font-medium">التاريخ:</span>
          <span className="text-text-primary font-bold mr-auto">
            {formatDate(booking.date)}
          </span>
        </div>
        <div className="flex items-center gap-3 text-text-secondary">
          <Clock className="w-5 h-5 text-primary" />
          <span className="font-medium">الساعة:</span>
          <span className="text-text-primary font-bold mr-auto">
            {booking.timeSlot}
          </span>
        </div>
        {booking.clientFirstName && (
          <div className="flex items-center gap-3 text-text-secondary">
            <Scissors className="w-5 h-5 text-primary" />
            <span className="font-medium">الاسم:</span>
            <span className="text-text-primary font-bold mr-auto">
              {booking.clientFirstName} {booking.clientLastName}
            </span>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default BookingConfirm;
