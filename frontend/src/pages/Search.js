import { useState } from 'react';
import { SearchBar } from '../components/search/SearchBar';
import { SearchResults } from '../components/search/SearchResults';
import { useApp } from '../store/AppContext';

export function SearchPage() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const { documents } = useApp();

  const handleSearch = (searchQuery) => {
    setQuery(searchQuery);
    const q = searchQuery.toLowerCase();
    setResults(
      documents.filter(
        (d) => d.title.toLowerCase().includes(q) || d.fileName.toLowerCase().includes(q)
      )
    );
  };

  return (
    <div className="max-w-3xl mx-auto py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Search Documents</h1>
        <p className="text-gray-500">Search by document title or file name</p>
      </div>

      <SearchBar onSearch={handleSearch} />

      <div className="mt-8">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Search Results ({results.length})
        </h2>
        <SearchResults results={results} />
      </div>
    </div>
  );
}
