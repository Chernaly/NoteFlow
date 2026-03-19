import { useMemo } from 'react';
import { useNoteStore } from '../stores/noteStore';

export function useSearch(query: string) {
  const notes = useNoteStore((s) => s.notes);

  return useMemo(() => {
    if (!query.trim()) return notes;
    const q = query.toLowerCase().trim();
    return notes.filter(
      (n) =>
        n.title.toLowerCase().includes(q) || n.content.toLowerCase().includes(q)
    );
  }, [notes, query]);
}

export function highlightText(text: string, query: string): string {
  if (!query.trim()) return text;
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return text.replace(
    new RegExp(`(${escaped})`, 'gi'),
    '%%HIGHLIGHT_START%%$1%%HIGHLIGHT_END%%'
  );
}
