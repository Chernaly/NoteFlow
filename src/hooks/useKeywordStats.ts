import { useMemo } from 'react';
import { useNoteStore } from '../stores/noteStore';
import { useCategoryStore } from '../stores/categoryStore';
import { useTagStore } from '../stores/tagStore';
import { extractKeywords, extractKeywordsFromNotes } from '../utils/keywords';

export function useKeywordStats(noteId?: string) {
  const notes = useNoteStore((s) => s.notes);
  const categories = useCategoryStore((s) => s.categories);
  const tags = useTagStore((s) => s.tags);

  const keywords = useMemo(() => {
    if (noteId) {
      const note = notes.find((n) => n.id === noteId);
      return note ? extractKeywords(note.content) : [];
    }
    return extractKeywordsFromNotes(notes);
  }, [notes, noteId]);

  const tagDistribution = useMemo(() => {
    const freq = new Map<string, number>();
    for (const note of notes) {
      for (const tag of note.tags) {
        freq.set(tag, (freq.get(tag) || 0) + 1);
      }
    }
    return Array.from(freq.entries())
      .map(([name, count]) => {
        const tag = tags.find((t) => t.name === name);
        return { name, count, color: tag?.color || '#6b7280' };
      })
      .sort((a, b) => b.count - a.count);
  }, [notes, tags]);

  const categoryDistribution = useMemo(() => {
    const freq = new Map<string, number>();
    for (const note of notes) {
      freq.set(note.categoryId, (freq.get(note.categoryId) || 0) + 1);
    }
    return Array.from(freq.entries())
      .map(([id, count]) => {
        const cat = categories.find((c) => c.id === id);
        return { name: cat?.name || '未知', count, color: cat?.color || '#6b7280' };
      })
      .sort((a, b) => b.count - a.count);
  }, [notes, categories]);

  return { keywords, tagDistribution, categoryDistribution };
}
