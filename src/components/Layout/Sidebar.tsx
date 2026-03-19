import { NavLink } from 'react-router-dom';
import {
  Home,
  BarChart3,
  Settings,
  FolderOpen,
  Tag,
  Plus,
  Moon,
  Sun,
  X,
  FileText,
} from 'lucide-react';
import { useCategoryStore } from '../../stores/categoryStore';
import { useTagStore } from '../../stores/tagStore';
import { useUIStore } from '../../stores/uiStore';

export default function Sidebar() {
  const { sidebarOpen, theme, toggleTheme, setSidebarOpen } = useUIStore();
  const categories = useCategoryStore((s) => s.categories);
  const tags = useTagStore((s) => s.tags);

  const navLinkClass = (isActive: boolean) =>
    `flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
      isActive
        ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300 font-medium'
        : 'text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800'
    }`;

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 z-30 transform transition-transform duration-200 lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 h-14 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-blue-500" />
            <span className="font-bold text-lg text-gray-800 dark:text-gray-100">NoteFlow</span>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <nav className="p-3 space-y-1 overflow-y-auto h-[calc(100%-3.5rem)]">
          {/* Main nav */}
          <NavLink to="/" className={({ isActive }) => navLinkClass(isActive)} onClick={() => setSidebarOpen(false)}>
            <Home className="w-4 h-4" />
            所有笔记
          </NavLink>
          <NavLink to="/analytics" className={({ isActive }) => navLinkClass(isActive)} onClick={() => setSidebarOpen(false)}>
            <BarChart3 className="w-4 h-4" />
            数据统计
          </NavLink>
          <NavLink to="/settings" className={({ isActive }) => navLinkClass(isActive)} onClick={() => setSidebarOpen(false)}>
            <Settings className="w-4 h-4" />
            设置
          </NavLink>

          <div className="border-t border-gray-200 dark:border-gray-700 my-3" />

          {/* Categories */}
          <div className="flex items-center justify-between px-3 mb-1">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
              分类
            </span>
            <NavLink
              to="/settings"
              className="p-0.5 rounded hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <Plus className="w-3.5 h-3.5 text-gray-400" />
            </NavLink>
          </div>
          {categories.map((cat) => (
            <NavLink
              key={cat.id}
              to={`/category/${cat.id}`}
              className={({ isActive }) => navLinkClass(isActive)}
              onClick={() => setSidebarOpen(false)}
            >
              <FolderOpen className="w-4 h-4" style={{ color: cat.color }} />
              {cat.name}
            </NavLink>
          ))}

          <div className="border-t border-gray-200 dark:border-gray-700 my-3" />

          {/* Tags */}
          <div className="flex items-center justify-between px-3 mb-1">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
              标签
            </span>
            <NavLink
              to="/settings"
              className="p-0.5 rounded hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <Plus className="w-3.5 h-3.5 text-gray-400" />
            </NavLink>
          </div>
          {tags.map((tag) => (
            <NavLink
              key={tag.id}
              to={`/tag/${tag.id}`}
              className={({ isActive }) => navLinkClass(isActive)}
              onClick={() => setSidebarOpen(false)}
            >
              <Tag className="w-4 h-4" style={{ color: tag.color }} />
              {tag.name}
            </NavLink>
          ))}

          {/* Theme toggle at bottom */}
          <div className="mt-auto pt-4">
            <button
              onClick={toggleTheme}
              className="flex items-center gap-2 px-3 py-2 w-full rounded-lg text-sm text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800 transition-colors"
            >
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
              {theme === 'light' ? '暗色模式' : '亮色模式'}
            </button>
          </div>
        </nav>
      </aside>
    </>
  );
}
