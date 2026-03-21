import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useThemeStore = create(
  persist(
    (set) => ({
      isDark: true,

      toggleTheme: () =>
        set((state) => {
          const newIsDark = !state.isDark;
          if (newIsDark) {
            document.documentElement.classList.remove('light');
          } else {
            document.documentElement.classList.add('light');
          }
          return { isDark: newIsDark };
        }),

      initTheme: () => {
        // Run on app startup to apply persisted theme
        const stored = JSON.parse(localStorage.getItem('theme-store') || '{}');
        const isDark = stored?.state?.isDark ?? true;
        if (!isDark) {
          document.documentElement.classList.add('light');
        } else {
          document.documentElement.classList.remove('light');
        }
      },
    }),
    { name: 'theme-store' }
  )
);

export default useThemeStore;
