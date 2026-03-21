import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { User, Scissors, Send } from 'lucide-react';
import { bookingSchema } from '../../utils/validators';
import { formatDate } from '../../utils/dateHelpers';
import Button from '../ui/Button';

const BookingForm = ({
  services = [],
  selectedDate,
  selectedTimeSlot,
  onSubmit,
  loading = false,
  error = null,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      date: selectedDate || '',
      timeSlot: selectedTimeSlot || '',
      serviceId: '',
      clientFirstName: '',
      clientLastName: '',
    },
  });

  const activeServices = services.filter(s => s.isActive !== false);

  const onFormSubmit = (data) => {
    onSubmit({
      ...data,
      date: selectedDate,
      timeSlot: selectedTimeSlot,
    });
  };

  const isReady = selectedDate && selectedTimeSlot;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-2xl p-6"
    >
      <h3 className="text-lg font-bold text-text-primary mb-2 flex items-center gap-2">
        📝 بيانات الحجز
      </h3>

      {selectedDate && selectedTimeSlot && (
        <p className="text-sm text-primary mb-4">
          {formatDate(selectedDate)} — الساعة {selectedTimeSlot}
        </p>
      )}

      <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4">
        {/* First Name */}
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-1.5">الاسم</label>
          <div className="relative">
            <User className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input
              {...register('clientFirstName')}
              placeholder="أدخل اسمك"
              className="w-full bg-bg-dark border border-border rounded-xl py-3 pr-10 pl-4 text-text-primary placeholder-text-muted focus:border-primary focus:ring-1 focus:ring-primary/30 outline-none transition-all text-sm"
            />
          </div>
          {errors.clientFirstName && (
            <p className="text-danger text-xs mt-1">{errors.clientFirstName.message}</p>
          )}
        </div>

        {/* Last Name */}
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-1.5">اللقب</label>
          <div className="relative">
            <User className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input
              {...register('clientLastName')}
              placeholder="أدخل لقبك"
              className="w-full bg-bg-dark border border-border rounded-xl py-3 pr-10 pl-4 text-text-primary placeholder-text-muted focus:border-primary focus:ring-1 focus:ring-primary/30 outline-none transition-all text-sm"
            />
          </div>
          {errors.clientLastName && (
            <p className="text-danger text-xs mt-1">{errors.clientLastName.message}</p>
          )}
        </div>

        {/* Service */}
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-1.5">الخدمة</label>
          <div className="relative">
            <Scissors className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <select
              {...register('serviceId')}
              className="w-full bg-bg-dark border border-border rounded-xl py-3 pr-10 pl-4 text-text-primary focus:border-primary focus:ring-1 focus:ring-primary/30 outline-none transition-all text-sm appearance-none cursor-pointer"
            >
              <option value="">اختر الخدمة</option>
              {activeServices.map((service) => (
                <option key={service._id} value={service._id}>
                  {service.name} — {service.duration} دقيقة — {service.price} د.ج
                </option>
              ))}
            </select>
          </div>
          {errors.serviceId && (
            <p className="text-danger text-xs mt-1">{errors.serviceId.message}</p>
          )}
        </div>

        {/* Error */}
        {error && (
          <div className="bg-danger/10 border border-danger/20 rounded-xl p-3 text-danger text-sm">
            {error}
          </div>
        )}

        {/* Submit */}
        <Button
          type="submit"
          variant="primary"
          size="lg"
          loading={loading}
          disabled={!isReady}
          icon={<Send className="w-4 h-4" />}
          className="w-full"
        >
          تأكيد الحجز
        </Button>

        {!isReady && (
          <p className="text-center text-text-muted text-xs">
            يرجى اختيار التاريخ والساعة أولاً
          </p>
        )}
      </form>
    </motion.div>
  );
};

export default BookingForm;
