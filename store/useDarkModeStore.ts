import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface DarkModeState {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  setDarkMode: (v: boolean) => void;
}

export const useDarkModeStore = create<DarkModeState>()(
  persist(
    (set) => ({
      isDarkMode: false,
      toggleDarkMode: () => set((s) => ({ isDarkMode: !s.isDarkMode })),
      setDarkMode: (v) => set({ isDarkMode: v }),
    }),
    {
      name: "dark-mode",
      storage: createJSONStorage(() => AsyncStorage),
      version: 1,
      partialize: (state) => ({ isDarkMode: state.isDarkMode }),
    }
  )
);
