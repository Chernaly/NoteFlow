import { create } from 'zustand';
import type { Tag } from '../types';
import { apiGet, apiPost, apiDelete } from '../utils/api';

interface TagState {
  tags: Tag[];
  addTag: (name: string, color?: string) => void;
  deleteTag: (id: string) => void;
  loadFromStorage: () => void;
}

export const useTagStore = create<TagState>((set, get) => ({
  tags: [],

  loadFromStorage: () => {
    apiGet<Tag[]>('/tags')
      .then((tags) => set({ tags }))
      .catch(() => {});
  },

  addTag: (name, color) => {
    const tag: Tag = { id: crypto.randomUUID(), name, color };
    set({ tags: [...get().tags, tag] });
    apiPost('/tags', tag).catch(console.error);
  },

  deleteTag: (id) => {
    set({ tags: get().tags.filter((t) => t.id !== id) });
    apiDelete(`/tags/${id}`).catch(console.error);
  },
}));
