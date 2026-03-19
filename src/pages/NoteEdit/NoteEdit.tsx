import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Trash2, X } from 'lucide-react';
import NoteEditor from '../../components/NoteEditor/NoteEditor';
import ConfirmDialog from '../../components/ConfirmDialog/ConfirmDialog';
import { useNoteStore } from '../../stores/noteStore';
import { useCategoryStore } from '../../stores/categoryStore';
import { useTagStore } from '../../stores/tagStore';
import { useUIStore } from '../../stores/uiStore';

export default function NoteEdit() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const note = useNoteStore((s) => s.notes.find((n) => n.id === id));
  const updateNote = useNoteStore((s) => s.updateNote);
  const deleteNote = useNoteStore((s) => s.deleteNote);
  const categories = useCategoryStore((s) => s.categories);
  const tags = useTagStore((s) => s.tags);
  const addToast = useUIStore((s) => s.addToast);

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [showDelete, setShowDelete] = useState(false);
  const [tagInput, setTagInput] = useState('');
  const [showTagDropdown, setShowTagDropdown] = useState(false);

  useEffect(() => {
    if (note) {
      setTitle(note.title);
      setContent(note.content);
      setCategoryId(note.categoryId);
      setSelectedTags(note.tags);
    }
  }, [note]);

  if (!note) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-gray-400">
        <p className="text-lg">笔记不存在</p>
        <button
          onClick={() => navigate('/')}
          className="mt-3 text-blue-500 hover:underline text-sm"
        >
          返回首页
        </button>
      </div>
    );
  }

  const handleSave = () => {
    updateNote(note.id, { title, content, categoryId, tags: selectedTags });
    addToast('笔记已保存');
  };

  const handleDelete = () => {
    deleteNote(note.id);
    addToast('笔记已删除', 'info');
    navigate('/');
  };

  const availableTags = tags.filter((t) => !selectedTags.includes(t.name));

  const addTag = (name: string) => {
    if (name && !selectedTags.includes(name)) {
      setSelectedTags([...selectedTags, name]);
    }
    setTagInput('');
    setShowTagDropdown(false);
  };

  const removeTag = (name: string) => {
    setSelectedTags(selectedTags.filter((t) => t !== name));
  };

  return (
    <div>
      {/* Top bar */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-800 dark:hover:text-gray-200 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          返回
        </button>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowDelete(true)}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm border border-red-200 dark:border-red-800 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
            删除
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-1.5 rounded-lg bg-blue-500 text-white text-sm hover:bg-blue-600 transition-colors shadow-sm"
          >
            保存
          </button>
        </div>
      </div>

      {/* Title */}
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="笔记标题..."
        className="w-full text-2xl font-bold bg-transparent border-none outline-none text-gray-800 dark:text-gray-100 placeholder-gray-300 dark:placeholder-gray-600 mb-4"
      />

      {/* Meta: category + tags */}
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <select
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
          className="px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-sm text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>

        {/* Tags */}
        <div className="relative flex flex-wrap items-center gap-1.5">
          {selectedTags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300"
            >
              {tag}
              <button onClick={() => removeTag(tag)}>
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
          <div className="relative">
            <input
              type="text"
              value={tagInput}
              onChange={(e) => {
                setTagInput(e.target.value);
                setShowTagDropdown(true);
              }}
              onFocus={() => setShowTagDropdown(true)}
              onBlur={() => setTimeout(() => setShowTagDropdown(false), 200)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && tagInput.trim()) {
                  addTag(tagInput.trim());
                }
              }}
              placeholder="添加标签"
              className="w-24 px-2 py-1 text-xs rounded-full border border-gray-200 dark:border-gray-600 bg-transparent dark:bg-gray-800 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-400"
            />
            {showTagDropdown && availableTags.length > 0 && tagInput && (
              <div className="absolute top-full left-0 mt-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg shadow-lg z-10 min-w-[120px]">
                {availableTags
                  .filter((t) => t.name.includes(tagInput))
                  .map((tag) => (
                    <button
                      key={tag.id}
                      onMouseDown={() => addTag(tag.name)}
                      className="w-full text-left px-3 py-1.5 text-xs hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                    >
                      {tag.name}
                    </button>
                  ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Editor */}
      <NoteEditor value={content} onChange={setContent} />

      <ConfirmDialog
        open={showDelete}
        title="删除笔记"
        message="确定要删除这篇笔记吗？此操作不可撤销。"
        onConfirm={handleDelete}
        onCancel={() => setShowDelete(false)}
      />
    </div>
  );
}
