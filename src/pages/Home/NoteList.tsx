import { useMemo } from 'react';
import { useSearchParams, useParams, useNavigate } from 'react-router-dom';
import { Plus, SortAsc, SortDesc, FileText } from 'lucide-react';
import NoteCard from '../../components/NoteCard/NoteCard';
import { useNoteStore } from '../../stores/noteStore';
import { useCategoryStore } from '../../stores/categoryStore';
import { useTagStore } from '../../stores/tagStore';
import { useUIStore } from '../../stores/uiStore';
import { useSearch } from '../../hooks/useSearch';

function NoteList() {
  const navigate = useNavigate();
  const notes = useNoteStore((s) => s.notes);
  const categories = useCategoryStore((s) => s.categories);
  const tags = useTagStore((s) => s.tags);
  const sortBy = useUIStore((s) => s.sortBy);
  const setSortBy = useUIStore((s) => s.setSortBy);
  const addToast = useUIStore((s) => s.addToast);
  const addNote = useNoteStore((s) => s.addNote);

  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('q') || '';
  const filteredNotes = useSearch(searchQuery);

  const { categoryName, tagName } = useParams();

  const displayNotes = useMemo(() => {
    let result = filteredNotes;

    if (categoryName) {
      const cat = categories.find(
        (c) => c.name === categoryName || c.id === categoryName
      );
      if (cat) result = result.filter((n) => n.categoryId === cat.id);
    }

    if (tagName) {
      const tag = tags.find(
        (t) => t.name === tagName || t.id === tagName
      );
      if (tag) result = result.filter((n) => n.tags.includes(tag.name));
    }

    return [...result].sort((a, b) =>
      sortBy === 'updatedAt'
        ? new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
        : new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }, [filteredNotes, sortBy, categoryName, tagName, categories, tags]);

  const handleNew = () => {
    const defaultCat = categories[0];
    const note = addNote({
      title: '',
      content: '',
      categoryId: defaultCat?.id || 'default',
      tags: [],
    });
    addToast('笔记已创建');
    navigate(`/note/${note.id}`);
  };

  let pageTitle = '所有笔记';
  let pageDesc = `${notes.length} 篇笔记`;

  if (categoryName) {
    const cat = categories.find(
      (c) => c.name === categoryName || c.id === categoryName
    );
    pageTitle = cat?.name || categoryName;
    pageDesc = `${displayNotes.length} 篇笔记`;
  }

  if (tagName) {
    const tag = tags.find(
      (t) => t.name === tagName || t.id === tagName
    );
    pageTitle = `标签: ${tag?.name || tagName}`;
    pageDesc = `${displayNotes.length} 篇笔记`;
  }

  if (searchQuery) {
    pageDesc = `搜索"${searchQuery}"找到 ${displayNotes.length} 条结果`;
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
            {pageTitle}
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{pageDesc}</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setSortBy(sortBy === 'updatedAt' ? 'createdAt' : 'updatedAt')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-600 text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            title="切换排序"
          >
            {sortBy === 'updatedAt' ? <SortDesc className="w-4 h-4" /> : <SortAsc className="w-4 h-4" />}
            {sortBy === 'updatedAt' ? '最近更新' : '最近创建'}
          </button>
          <button
            onClick={handleNew}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-blue-500 text-white text-sm hover:bg-blue-600 transition-colors shadow-sm"
          >
            <Plus className="w-4 h-4" />
            新建笔记
          </button>
        </div>
      </div>

      {displayNotes.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-gray-400 dark:text-gray-500">
          <FileText className="w-12 h-12 mb-3 opacity-50" />
          <p className="text-lg">
            {searchQuery ? '没有找到匹配的笔记' : '还没有笔记'}
          </p>
          <p className="text-sm mt-1">
            {searchQuery ? '试试其他关键词' : '点击"新建笔记"开始记录'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {displayNotes.map((note) => (
            <NoteCard key={note.id} note={note} searchQuery={searchQuery} />
          ))}
        </div>
      )}
    </div>
  );
}

export default NoteList;
