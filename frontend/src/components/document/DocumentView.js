import { useParams } from 'react-router-dom';
import { useApp } from '../../store/AppContext';
import { formatFileSize, formatDate, truncateText } from '../../utils/helpers';
import { FileText, Play, Copy, RefreshCw } from 'lucide-react';

export function DocumentView() {
  const { documentId } = useParams();
  const { documents, setNotification } = useApp();

  const document = documents.find((d) => d.id === parseInt(documentId));

  if (!document) {
    return (
      <div className="max-w-4xl mx-auto py-12 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Document Not Found</h2>
        <p className="text-gray-500">The document you are looking for does not exist.</p>
      </div>
    );
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(document.content || '');
    setNotification('Content copied to clipboard', 'success');
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-xl shadow border border-gray-200 overflow-hidden">
        <div className="border-b border-gray-200 bg-gray-50 p-6 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{document.title}</h1>
            <p className="text-gray-500 mt-1">{document.fileName}</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handleCopy}
              className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition"
              title="Copy content"
            >
              <Copy size={20} />
            </button>
            <button
              className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition"
              title="Refresh"
            >
              <RefreshCw size={20} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 p-6 border-b border-gray-200 bg-gray-50">
          <div className="p-4 bg-white rounded-lg border border-gray-200">
            <p className="text-xs text-gray-500 uppercase font-semibold mb-1">File Size</p>
            <p className="text-gray-900 font-medium">{formatFileSize(document.fileSize || 0)}</p>
          </div>
          <div className="p-4 bg-white rounded-lg border border-gray-200">
            <p className="text-xs text-gray-500 uppercase font-semibold mb-1">File Type</p>
            <p className="text-gray-900 font-medium">{document.fileType || '-'}</p>
          </div>
          <div className="p-4 bg-white rounded-lg border border-gray-200">
            <p className="text-xs text-gray-500 uppercase font-semibold mb-1">Status</p>
            <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(document.status || 'PENDING')}`}>
              {document.status || 'PENDING'}
            </span>
          </div>
          <div className="p-4 bg-white rounded-lg border border-gray-200">
            <p className="text-xs text-gray-500 uppercase font-semibold mb-1">Uploaded</p>
            <p className="text-gray-900 font-medium">{formatDate(document.uploadedAt)}</p>
          </div>
        </div>

        <div className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 bg-gray-100 rounded flex items-center justify-center text-gray-600">
              <FileText size={16} />
            </div>
            <h2 className="text-lg font-semibold text-gray-900">Content</h2>
          </div>
          <div className="bg-gray-900 rounded-lg p-4 font-mono text-sm text-gray-300 overflow-x-auto max-h-96">
            {truncateText(document.content || '', 2000)}
          </div>
        </div>

        <div className="p-6 border-t border-gray-200 bg-gray-50">
          <button
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition"
          >
            <Play size={18} className="mr-2" />
            Ask AI about this document
          </button>
        </div>
      </div>
    </div>
  );
}

function getStatusColor(status) {
  switch (status) {
    case 'PENDING': return 'text-yellow-600 bg-yellow-100 border-yellow-200';
    case 'PROCESSING': return 'text-blue-600 bg-blue-100 border-blue-200';
    case 'COMPLETED': return 'text-green-600 bg-green-100 border-green-200';
    case 'FAILED': return 'text-red-600 bg-red-100 border-red-200';
    default: return 'text-gray-600 bg-gray-100 border-gray-200';
  }
}
