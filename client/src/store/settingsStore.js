import { create } from 'zustand';
import settingsService from '../services/settingsService';

const useSettingsStore = create((set) => ({
  settings: null,
  isLoading: true,

  fetchPublicSettings: async () => {
    try {
      const { data } = await settingsService.getPublic();
      set({ settings: data.data, isLoading: false });
    } catch {
      set({ isLoading: false });
    }
  },

  fetchAdminSettings: async () => {
    try {
      const { data } = await settingsService.getAdmin();
      set({ settings: data.data, isLoading: false });
    } catch {
      set({ isLoading: false });
    }
  },

  updateSettings: (newSettings) => set((state) => ({
    settings: { ...state.settings, ...newSettings },
  })),
}));

export default useSettingsStore;
