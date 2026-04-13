import { create } from 'zustand';

export const useAppStore = create((set) => ({
  user: null,
  token: null,
  onboardingComplete: false,
  setUser: (user) => set({ user }),
  setToken: (token) => set({ token }),
  completeOnboarding: () => set({ onboardingComplete: true }),
  logout: () => set({ user: null, token: null })
}));
