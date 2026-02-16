import { create } from 'zustand';
import { persist, devtools } from 'zustand/middleware';

interface UserPreferencesState {
  theme: 'dark' | 'light';

  // Actions
  setTheme: (theme: 'dark' | 'light') => void;
  toggleTheme: () => void;
  resetPreferences: () => void;
}

const initialState = {
  theme: 'dark' as const,
};

export const useUserPreferences = create<UserPreferencesState>()(
  devtools(
    persist(
      (set) => ({
        ...initialState,
        setTheme: (theme) => set({ theme }),
        toggleTheme: () => set((state) => ({
          theme: state.theme === 'light' ? 'dark' : 'light'
        })),
        resetPreferences: () => set(initialState),
      }),
      { name: 'ls-user-prefs' } // Key in localStorage
    )
  )
);