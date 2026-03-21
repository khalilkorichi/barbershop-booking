import React from 'react';
import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';
import { isPastTime } from '../../utils/dateHelpers';
import Spinner from '../ui/Spinner';

const TimeSlotGrid = ({ slots = [], selectedSlot, onSelectSlot, selectedDate, loading }) => {
  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Spinner />
      </div>
    );
  }

  if (!selectedDate) {
    return (
      <div className="text-center py-12 text-text-muted">
        <Clock className="w-12 h-12 mx-auto mb-3 opacity-30" />
        <p>اختر تاريخاً لعرض الساعات المتاحة</p>
      </div>
    );
  }

  if (slots.length === 0) {
    return (
      <div className="text-center py-12 text-text-muted">
        <p className="text-lg mb-2">😞 لا توجد ساعات متاحة</p>
        <p className="text-sm">جرب تاريخاً آخر أو انضم لقائمة الانتظار</p>
      </div>
    );
  }

  return (
    <div>
      <h3 className="text-lg font-bold text-text-primary mb-4 flex items-center gap-2">
        🕐 اختر الساعة
      </h3>

      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
        {slots.map((slot) => {
          const time = typeof slot === 'string' ? slot : slot.time;
          const isBooked = typeof slot === 'object' && slot.isBooked;
          const isPast = isPastTime(selectedDate, time);
          const isDisabled = isBooked || isPast;
          const isSelected = selectedSlot === time;

          return (
            <motion.button
              key={time}
              whileHover={{ scale: isDisabled ? 1 : 1.05 }}
              whileTap={{ scale: isDisabled ? 1 : 0.95 }}
              onClick={() => !isDisabled && onSelectSlot(time)}
              disabled={isDisabled}
              className={`
                py-3 px-2 rounded-xl text-center font-semibold text-sm transition-all duration-300 border-none cursor-pointer
                ${isSelected
                  ? 'bg-gradient-to-br from-primary to-primary-dark text-bg-dark shadow-lg shadow-primary/30'
                  : isDisabled
                    ? 'bg-bg-card/50 text-text-muted cursor-not-allowed opacity-40 line-through'
                    : 'bg-bg-card hover:bg-bg-card-hover text-text-primary hover:text-primary'
                }
              `}
            >
              {time}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

export default TimeSlotGrid;
