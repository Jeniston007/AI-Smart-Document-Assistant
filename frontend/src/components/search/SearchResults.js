import { Link } from 'react-router-dom';
import { FileText } from 'lucide-react';
import { formatFileSize, formatDate } from '../../utils/helpers';

export function SearchResults({ results }) {
  if (results.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <FileText size={32} className="text-gray-400" />
        </div>
        <h3 className="text-lg font-medium text-gray-900">No results found</h3>
        <p className="text-gray-500 mt-2">Try adjusting your search terms</p>
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      {results.map((doc) => (
        <Link
          key={doc.id}
          to={`/documents/${doc.id}`}
          className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md transition block"
        >
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900">{doc.title}</h3>
              <p className="text-sm text-gray-500 mt-1">{doc.fileName}</p>
            </div>
            <span className="text-xs font-medium text-indigo-600 bg-indigo-50 px-2 py-1 rounded border border-indigo-200">
              View
            </span>
          </div>
          <div className="flex items-center justify-between text-xs text-gray-500 mt-3">
            <span>{formatFileSize(doc.fileSize || 0)}</span>
            <span>{formatDate(doc.uploadedAt)}</span>
          </div>
        </Link>
      ))}
    </div>
  );
}
