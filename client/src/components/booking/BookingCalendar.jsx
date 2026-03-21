import React from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { formatDateShort, getDayNameAr, isToday, getNext7Days, formatDateISO } from '../../utils/dateHelpers';

const BookingCalendar = ({ selectedDate, onSelectDate, specialDays = [] }) => {
  const days = getNext7Days();

  const isSpecialDay = (date) => {
    const isoDate = formatDateISO(date);
    return specialDays.find(sd => formatDateISO(sd.date) === isoDate);
  };

  return (
    <div>
      <h3 className="text-lg font-bold text-text-primary mb-4 flex items-center gap-2">
        📅 اختر التاريخ
      </h3>

      <div className="grid grid-cols-7 gap-2">
        {days.map((day) => {
          const isoDate = formatDateISO(day);
          const isSelected = selectedDate && formatDateISO(selectedDate) === isoDate;
          const special = isSpecialDay(day);
          const isHoliday = special?.type === 'holiday' && !special?.isOpen;

          return (
            <motion.button
              key={isoDate}
              whileHover={{ scale: isHoliday ? 1 : 1.05 }}
              whileTap={{ scale: isHoliday ? 1 : 0.95 }}
              onClick={() => !isHoliday && onSelectDate(day)}
              disabled={isHoliday}
              className={`
                relative p-3 rounded-xl text-center transition-all duration-300 cursor-pointer border-none
                ${isSelected
                  ? 'bg-gradient-to-br from-primary to-primary-dark text-bg-dark shadow-lg shadow-primary/30'
                  : isHoliday
                    ? 'bg-bg-card/50 text-text-muted cursor-not-allowed opacity-50'
                    : 'bg-bg-card hover:bg-bg-card-hover text-text-primary'
                }
              `}
            >
              <div className="text-[10px] font-medium mb-1 opacity-70">
                {getDayNameAr(day)}
              </div>
              <div className="text-lg font-bold">
                {day.getDate()}
              </div>
              <div className="text-[10px] opacity-60">
                {formatDateShort(day).split(' ')[0]}
              </div>
              {isToday(day) && (
                <div className={`text-[9px] mt-1 font-bold ${isSelected ? 'text-bg-dark' : 'text-primary'}`}>
                  اليوم
                </div>
              )}
              {isHoliday && (
                <div className="text-[9px] mt-1 text-danger font-bold">عطلة</div>
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

export default BookingCalendar;
