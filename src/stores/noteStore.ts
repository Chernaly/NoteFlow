import { create } from 'zustand';
import type { Note } from '../types';
import { apiGet, apiPost, apiPut, apiDelete } from '../utils/api';

interface NoteState {
  notes: Note[];
  addNote: (note: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>) => Note;
  updateNote: (id: string, updates: Partial<Omit<Note, 'id' | 'createdAt'>>) => void;
  deleteNote: (id: string) => void;
  getNote: (id: string) => Note | undefined;
  loadFromStorage: () => void;
}

export const useNoteStore = create<NoteState>((set, get) => ({
  notes: [],

  loadFromStorage: () => {
    apiGet<Note[]>('/notes')
      .then((notes) => set({ notes }))
      .catch(() => {});
  },

  addNote: (partial) => {
    const now = new Date().toISOString();
    const note: Note = {
      ...partial,
      id: crypto.randomUUID(),
      createdAt: now,
      updatedAt: now,
    };
    const notes = [...get().notes, note];
    set({ notes });
    apiPost('/notes', note).catch(console.error);
    return note;
  },

  updateNote: (id, updates) => {
    const updated = get().notes.map((n) =>
      n.id === id ? { ...n, ...updates, updatedAt: new Date().toISOString() } : n
    );
    set({ notes: updated });
    const note = updated.find((n) => n.id === id);
    if (note) apiPut(`/notes/${id}`, note).catch(console.error);
  },

  deleteNote: (id) => {
    set({ notes: get().notes.filter((n) => n.id !== id) });
    apiDelete(`/notes/${id}`).catch(console.error);
  },

  getNote: (id) => get().notes.find((n) => n.id === id),
}));
