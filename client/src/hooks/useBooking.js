import { useCallback, useEffect, useState } from 'react';
import useBookingStore from '../store/bookingStore';
import bookingService from '../services/bookingService';
import { formatDateISO } from '../utils/dateHelpers';

const useBooking = () => {
  const store = useBookingStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchServices = useCallback(async () => {
    try {
      const { data } = await bookingService.getServices();
      store.setServices(data.data || []);
    } catch (err) {
      console.error('Failed to fetch services:', err);
    }
  }, []);

  const fetchAvailability = useCallback(async (date) => {
    if (!date) return;
    setLoading(true);
    try {
      const dateStr = formatDateISO(date);
      const { data } = await bookingService.getAvailability(dateStr);
      store.setAvailableSlots(data.data?.availableSlots || []);
      if (data.data?.busyLevel) {
        store.setBusyLevel(data.data.busyLevel);
      }
    } catch (err) {
      console.error('Failed to fetch availability:', err);
      store.setAvailableSlots([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const submitBooking = useCallback(async (formData) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await bookingService.createAppointment(formData);
      store.setBookingResult(data.data);
      return data.data;
    } catch (err) {
      const message = err.response?.data?.message || 'حدث خطأ أثناء الحجز';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (store.selectedDate) {
      fetchAvailability(store.selectedDate);
    }
  }, [store.selectedDate, fetchAvailability]);

  return {
    ...store,
    loading,
    error,
    fetchServices,
    fetchAvailability,
    submitBooking,
  };
};

export default useBooking;
