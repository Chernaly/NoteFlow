import { create } from 'zustand';
import type { Category } from '../types';
import { apiGet, apiPost, apiDelete } from '../utils/api';

interface CategoryState {
  categories: Category[];
  addCategory: (name: string, color?: string) => void;
  deleteCategory: (id: string) => void;
  loadFromStorage: () => void;
}

export const useCategoryStore = create<CategoryState>((set, get) => ({
  categories: [],

  loadFromStorage: () => {
    apiGet<Category[]>('/categories')
      .then((categories) => set({ categories }))
      .catch(() => {});
  },

  addCategory: (name, color) => {
    const cat: Category = { id: crypto.randomUUID(), name, color };
    set({ categories: [...get().categories, cat] });
    apiPost('/categories', cat).catch(console.error);
  },

  deleteCategory: (id) => {
    set({ categories: get().categories.filter((c) => c.id !== id) });
    apiDelete(`/categories/${id}`).catch(console.error);
  },
}));
