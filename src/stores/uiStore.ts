import { create } from 'zustand';
import { getStorage, setStorage } from '../utils/storage';

type SortBy = 'updatedAt' | 'createdAt';

interface UIState {
  theme: 'light' | 'dark';
  sidebarOpen: boolean;
  sortBy: SortBy;
  toasts: Toast[];
  toggleTheme: () => void;
  setSidebarOpen: (open: boolean) => void;
  toggleSidebar: () => void;
  setSortBy: (sort: SortBy) => void;
  addToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  removeToast: (id: string) => void;
  loadFromStorage: () => void;
}

export interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

export const useUIStore = create<UIState>((set, get) => ({
  theme: 'light',
  sidebarOpen: true,
  sortBy: 'updatedAt',
  toasts: [],

  loadFromStorage: () => {
    const theme = getStorage<'light' | 'dark'>('theme', 'light');
    set({ theme });
    applyTheme(theme);
  },

  toggleTheme: () => {
    const theme = get().theme === 'light' ? 'dark' : 'light';
    set({ theme });
    setStorage('theme', theme);
    applyTheme(theme);
  },

  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  setSortBy: (sortBy) => set({ sortBy }),

  addToast: (message, type = 'success') => {
    const toast: Toast = { id: crypto.randomUUID(), message, type };
    set((s) => ({ toasts: [...s.toasts, toast] }));
    setTimeout(() => get().removeToast(toast.id), 3000);
  },

  removeToast: (id) =>
    set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
}));

function applyTheme(theme: 'light' | 'dark') {
  if (theme === 'dark') {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
}
