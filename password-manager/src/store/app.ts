import { create } from 'zustand';

type View = 'auth' | 'dashboard' | 'settings';

interface AppState {
  currentView: View;
  isAuthenticated: boolean;
  setView: (view: View) => void;
  setAuthenticated: (auth: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  currentView: 'auth',
  isAuthenticated: false,
  setView: (view) => set({ currentView: view }),
  setAuthenticated: (auth) => set({ isAuthenticated: auth, currentView: auth ? 'dashboard' : 'auth' }),
}));
