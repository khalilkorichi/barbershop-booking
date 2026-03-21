import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/landing/Navbar';
import HeroSection from '../components/landing/HeroSection';
import StatsSection from '../components/landing/StatsSection';
import ServicesSection from '../components/landing/ServicesSection';
import HowItWorksSection from '../components/landing/HowItWorksSection';
import BookingSection from '../components/landing/BookingSection';
import Footer from '../components/landing/Footer';
import useBooking from '../hooks/useBooking';
import useSettingsStore from '../store/settingsStore';
import useSocket from '../hooks/useSocket';
import { formatDateISO } from '../utils/dateHelpers';

const LandingPage = () => {
  const navigate = useNavigate();
  const { settings, fetchPublicSettings } = useSettingsStore();
  const booking = useBooking();
  const [specialDays, setSpecialDays] = useState([]);
  const [workingHours, setWorkingHours] = useState(null);

  // Fetch initial data
  useEffect(() => {
    fetchPublicSettings();
    booking.fetchServices();
    fetchSpecialDays();
    fetchWorkingHours();
  }, []);

  const fetchSpecialDays = async () => {
    try {
      const { data } = await import('../services/bookingService').then(m => m.default.getSpecialDays());
      setSpecialDays(data.data || []);
    } catch (err) {
      console.error('Failed to fetch special days:', err);
    }
  };

  const fetchWorkingHours = async () => {
    try {
      const { data } = await import('../services/bookingService').then(m => m.default.getWeeklySchedule());
      setWorkingHours(data.data || null);
    } catch (err) {
      console.error('Failed to fetch working hours:', err);
    }
  };

  // Socket listeners
  const handleBusyLevelUpdate = useCallback((data) => {
    booking.setBusyLevel(data);
  }, []);

  const handleSlotsUpdate = useCallback(() => {
    if (booking.selectedDate) {
      booking.fetchAvailability(booking.selectedDate);
    }
  }, [booking.selectedDate]);

  useSocket('busy-level:update', handleBusyLevelUpdate);
  useSocket('slots:updated', handleSlotsUpdate);
  useSocket('appointment:new', handleSlotsUpdate);
  useSocket('appointment:cancelled', handleSlotsUpdate);

  // Join booking page room
  const { emit } = useSocket(null, null);
  useEffect(() => {
    emit('join:booking-page');
    return () => emit('leave:booking-page');
  }, [emit]);

  // Handle booking submission
  const handleSubmitBooking = async (formData) => {
    try {
      const result = await booking.submitBooking({
        ...formData,
        date: formatDateISO(booking.selectedDate),
        timeSlot: booking.selectedTimeSlot,
      });
      navigate('/confirmation', { state: { booking: result, contactChannels: settings?.contactChannels } });
    } catch (err) {
      // Error is handled in the hook
    }
  };

  const shopName = settings?.shopName || 'محل الحلاقة';

  return (
    <div className="min-h-screen bg-bg-dark">
      <Navbar shopName={shopName} />

      <HeroSection
        shopName={shopName}
        busyLevel={booking.busyLevel}
      />

      <StatsSection stats={settings?.stats} />

      <ServicesSection services={booking.services} />

      <HowItWorksSection />

      <BookingSection
        selectedDate={booking.selectedDate}
        selectedTimeSlot={booking.selectedTimeSlot}
        availableSlots={booking.availableSlots}
        services={booking.services}
        busyLevel={booking.busyLevel}
        specialDays={specialDays}
        loading={booking.loading}
        error={booking.error}
        onSelectDate={booking.setSelectedDate}
        onSelectSlot={booking.setSelectedTimeSlot}
        onSubmitBooking={handleSubmitBooking}
      />

      <Footer 
        shopName={shopName} 
        contactChannels={settings?.contactChannels} 
        workingHours={workingHours} 
      />
    </div>
  );
};

export default LandingPage;
