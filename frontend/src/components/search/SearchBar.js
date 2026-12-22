import { useState } from 'react';
import { Search } from 'lucide-react';
import { useApp } from '../../store/AppContext';

export function SearchBar({ onSearch }) {
  const [query, setQuery] = useState('');
  const { setNotification } = useApp();

  const handleSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) {
      setNotification('Please enter a search query', 'error');
      return;
    }
    onSearch(query);
  };

  return (
    <form onSubmit={handleSearch} className="flex max-w-md w-full">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search documents..."
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
        />
      </div>
      <button
        type="submit"
        className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition"
      >
        Search
      </button>
    </form>
  );
}
