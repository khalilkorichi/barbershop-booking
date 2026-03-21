import React from 'react';
import AnimatedSection from '../ui/AnimatedSection';
import BookingCalendar from '../booking/BookingCalendar';
import TimeSlotGrid from '../booking/TimeSlotGrid';
import BookingForm from '../booking/BookingForm';
import LiveStatusBadge from '../booking/LiveStatusBadge';

const BookingSection = ({
  selectedDate,
  selectedTimeSlot,
  availableSlots,
  services,
  busyLevel,
  specialDays,
  loading,
  error,
  onSelectDate,
  onSelectSlot,
  onSubmitBooking,
}) => {
  return (
    <section id="booking" className="py-20 relative">
      <div className="blur-circle w-[400px] h-[400px] bg-primary top-0 left-[-100px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-black mb-4">
              <span className="gradient-text">احجز موعدك الآن</span>
            </h2>
            <div className="flex justify-center mb-4">
              <LiveStatusBadge busyLevel={busyLevel} />
            </div>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Calendar & Time Slots - 3 columns */}
          <div className="lg:col-span-3 space-y-6">
            <AnimatedSection delay={0.1}>
              <div className="glass rounded-2xl p-6">
                <BookingCalendar
                  selectedDate={selectedDate}
                  onSelectDate={onSelectDate}
                  specialDays={specialDays}
                />
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="glass rounded-2xl p-6">
                <TimeSlotGrid
                  slots={availableSlots}
                  selectedSlot={selectedTimeSlot}
                  onSelectSlot={onSelectSlot}
                  selectedDate={selectedDate}
                  loading={loading}
                />
              </div>
            </AnimatedSection>
          </div>

          {/* Booking Form - 2 columns */}
          <div className="lg:col-span-2">
            <AnimatedSection delay={0.3}>
              <BookingForm
                services={services}
                selectedDate={selectedDate}
                selectedTimeSlot={selectedTimeSlot}
                onSubmit={onSubmitBooking}
                loading={loading}
                error={error}
              />
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingSection;
