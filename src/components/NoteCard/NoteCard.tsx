import { useNavigate } from 'react-router-dom';
import { Clock, Tag, FolderOpen } from 'lucide-react';
import type { Note } from '../../types';
import { useCategoryStore } from '../../stores/categoryStore';

interface Props {
  note: Note;
  searchQuery?: string;
}

function HighlightText({ text, query }: { text: string; query: string }) {
  if (!query.trim()) return <>{text}</>;
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = text.split(new RegExp(`(${escaped})`, 'gi'));
  return (
    <>
      {parts.map((part, i) =>
        part.toLowerCase() === query.toLowerCase() ? (
          <mark key={i} className="bg-yellow-200 dark:bg-yellow-700 rounded px-0.5">
            {part}
          </mark>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
}

export default function NoteCard({ note, searchQuery = '' }: Props) {
  const navigate = useNavigate();
  const categories = useCategoryStore((s) => s.categories);
  const category = categories.find((c) => c.id === note.categoryId);

  const preview = note.content
    .replace(/[#*`\[\]()>_~-]/g, '')
    .slice(0, 120)
    .trim();

  const date = new Date(note.updatedAt);
  const timeStr = date.toLocaleDateString('zh-CN', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div
      onClick={() => navigate(`/note/${note.id}`)}
      className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 cursor-pointer hover:shadow-md hover:border-blue-300 dark:hover:border-blue-600 transition-all group"
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-base font-semibold text-gray-800 dark:text-gray-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-1">
          <HighlightText text={note.title || '无标题'} query={searchQuery} />
        </h3>
      </div>

      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1.5 line-clamp-2">
        <HighlightText text={preview} query={searchQuery} />
      </p>

      <div className="flex items-center flex-wrap gap-2 mt-3">
        {category && (
          <span
            className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full border"
            style={{
              color: category.color,
              borderColor: category.color + '40',
              backgroundColor: category.color + '15',
            }}
          >
            <FolderOpen className="w-3 h-3" />
            {category.name}
          </span>
        )}
        {note.tags.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300"
          >
            <Tag className="w-3 h-3" />
            {tag}
          </span>
        ))}
        <span className="inline-flex items-center gap-1 text-xs text-gray-400 ml-auto">
          <Clock className="w-3 h-3" />
          {timeStr}
        </span>
      </div>
    </div>
  );
}
