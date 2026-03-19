import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useCategoryStore } from '../../stores/categoryStore';
import { useTagStore } from '../../stores/tagStore';
import { useUIStore } from '../../stores/uiStore';
import ConfirmDialog from '../../components/ConfirmDialog/ConfirmDialog';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#f97316'];

export default function Settings() {
  const { categories, addCategory, deleteCategory } = useCategoryStore();
  const { tags, addTag, deleteTag } = useTagStore();
  const addToast = useUIStore((s) => s.addToast);

  const [newCatName, setNewCatName] = useState('');
  const [newCatColor, setNewCatColor] = useState(COLORS[0]);
  const [newTagName, setNewTagName] = useState('');
  const [newTagColor, setNewTagColor] = useState(COLORS[0]);

  const [deleteTarget, setDeleteTarget] = useState<{ type: 'cat' | 'tag'; id: string; name: string } | null>(null);

  const handleAddCat = () => {
    if (!newCatName.trim()) return;
    addCategory(newCatName.trim(), newCatColor);
    setNewCatName('');
    addToast('分类已添加');
  };

  const handleAddTag = () => {
    if (!newTagName.trim()) return;
    addTag(newTagName.trim(), newTagColor);
    setNewTagName('');
    addToast('标签已添加');
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    if (deleteTarget.type === 'cat') {
      deleteCategory(deleteTarget.id);
      addToast('分类已删除', 'info');
    } else {
      deleteTag(deleteTarget.id);
      addToast('标签已删除', 'info');
    }
    setDeleteTarget(null);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-2">设置</h1>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">管理分类和标签</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Categories */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-4">
            分类管理
          </h2>

          <div className="space-y-2 mb-4">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className="flex items-center justify-between px-3 py-2 rounded-lg bg-gray-50 dark:bg-gray-700/50"
              >
                <div className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: cat.color }}
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-200">{cat.name}</span>
                </div>
                <button
                  onClick={() => setDeleteTarget({ type: 'cat', id: cat.id, name: cat.name })}
                  className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-400 hover:text-red-500 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={newCatName}
              onChange={(e) => setNewCatName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAddCat()}
              placeholder="新分类名称"
              className="flex-1 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-600 bg-transparent dark:bg-gray-800 text-sm text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <div className="flex items-center gap-1">
              {COLORS.slice(0, 4).map((c) => (
                <button
                  key={c}
                  onClick={() => setNewCatColor(c)}
                  className={`w-5 h-5 rounded-full border-2 transition-transform ${
                    newCatColor === c ? 'scale-125 border-gray-800 dark:border-white' : 'border-transparent'
                  }`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
            <button
              onClick={handleAddCat}
              className="p-1.5 rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Tags */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-4">
            标签管理
          </h2>

          <div className="space-y-2 mb-4">
            {tags.map((tag) => (
              <div
                key={tag.id}
                className="flex items-center justify-between px-3 py-2 rounded-lg bg-gray-50 dark:bg-gray-700/50"
              >
                <div className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: tag.color }}
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-200">{tag.name}</span>
                </div>
                <button
                  onClick={() => setDeleteTarget({ type: 'tag', id: tag.id, name: tag.name })}
                  className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-400 hover:text-red-500 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={newTagName}
              onChange={(e) => setNewTagName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAddTag()}
              placeholder="新标签名称"
              className="flex-1 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-600 bg-transparent dark:bg-gray-800 text-sm text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <div className="flex items-center gap-1">
              {COLORS.slice(0, 4).map((c) => (
                <button
                  key={c}
                  onClick={() => setNewTagColor(c)}
                  className={`w-5 h-5 rounded-full border-2 transition-transform ${
                    newTagColor === c ? 'scale-125 border-gray-800 dark:border-white' : 'border-transparent'
                  }`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
            <button
              onClick={handleAddTag}
              className="p-1.5 rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={!!deleteTarget}
        title={`删除${deleteTarget?.type === 'cat' ? '分类' : '标签'}`}
        message={`确定要删除"${deleteTarget?.name}"吗？`}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
