import { Menu, Moon, Sun } from 'lucide-react';
import { useUIStore } from '../../stores/uiStore';
import SearchBar from '../SearchBar/SearchBar';

export default function Header() {
  const { sidebarOpen, setSidebarOpen, theme, toggleTheme } = useUIStore();

  return (
    <header className="h-14 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 flex items-center px-4 gap-3 sticky top-0 z-10">
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="lg:hidden p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
      >
        <Menu className="w-5 h-5 text-gray-600 dark:text-gray-400" />
      </button>

      <SearchBar />

      <button
        onClick={toggleTheme}
        className="hidden sm:flex p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        title={theme === 'light' ? '切换暗色模式' : '切换亮色模式'}
      >
        {theme === 'light' ? (
          <Moon className="w-5 h-5 text-gray-600" />
        ) : (
          <Sun className="w-5 h-5 text-gray-400" />
        )}
      </button>
    </header>
  );
}
