import { Search, X } from 'lucide-react';
import { useState, useEffect } from 'react';

interface Props {
  onSearch?: (query: string) => void;
  value?: string;
}

export default function SearchBar({ onSearch, value: externalValue }: Props) {
  const [local, setLocal] = useState('');

  const query = externalValue !== undefined ? externalValue : local;

  useEffect(() => {
    if (onSearch) onSearch(query);
  }, [query, onSearch]);

  const clear = () => {
    setLocal('');
    if (onSearch) onSearch('');
  };

  return (
    <div className="relative flex-1 max-w-md">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
      <input
        type="text"
        placeholder="搜索笔记..."
        value={query}
        onChange={(e) => setLocal(e.target.value)}
        className="w-full pl-9 pr-8 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm text-gray-800 dark:text-gray-200 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 dark:focus:ring-blue-500 transition-shadow"
      />
      {query && (
        <button onClick={clear} className="absolute right-2 top-1/2 -translate-y-1/2">
          <X className="w-4 h-4 text-gray-400 hover:text-gray-600" />
        </button>
      )}
    </div>
  );
}
