import { create } from 'zustand';

const useBookingStore = create((set) => ({
  selectedDate: null,
  selectedTimeSlot: null,
  selectedService: null,
  availableSlots: [],
  services: [],
  busyLevel: { level: 'low', percentage: 0 },
  bookingResult: null,

  setSelectedDate: (date) => set({ selectedDate: date, selectedTimeSlot: null }),
  setSelectedTimeSlot: (slot) => set({ selectedTimeSlot: slot }),
  setSelectedService: (service) => set({ selectedService: service }),
  setAvailableSlots: (slots) => set({ availableSlots: slots }),
  setServices: (services) => set({ services }),
  setBusyLevel: (level) => set({ busyLevel: level }),
  setBookingResult: (result) => set({ bookingResult: result }),

  reset: () => set({
    selectedDate: null,
    selectedTimeSlot: null,
    selectedService: null,
    availableSlots: [],
    bookingResult: null,
  }),
}));

export default useBookingStore;
