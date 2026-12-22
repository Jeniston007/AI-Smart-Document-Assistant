import { Plus, FileText, Clock, Folder } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useApp } from '../../store/AppContext';
import { formatFileSize, formatDate, getStatusColor } from '../../utils/helpers';

export function DocumentList({ documents, onSelect, onProcess }) {
  const { setNotification } = useApp();

  const handleProcess = async (id) => {
    try {
      setNotification('Processing document...', 'info');
      await new Promise((r) => setTimeout(r, 1000));
      setNotification('Document processed successfully', 'success');
      onProcess(id);
    } catch (error) {
      setNotification('Failed to process document', 'error');
    }
  };

  if (documents.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Folder size={32} className="text-gray-400" />
        </div>
        <h3 className="text-lg font-medium text-gray-900">No documents yet</h3>
        <p className="text-gray-500 mt-2">Upload your first document to get started</p>
        <Link to="/upload" className="mt-4 inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-lg border border-indigo-200 transition">
          <Plus size={16} /> Upload Document
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      {documents.map((doc) => (
        <DocumentCard
          key={doc.id}
          document={doc}
          onSelect={() => onSelect(doc)}
          onProcess={() => handleProcess(doc.id)}
        />
      ))}
    </div>
  );
}

function DocumentCard({ document, onSelect, onProcess }) {
  const statusClass = getStatusColor(document.status || 'PENDING');

  return (
    <div
      onClick={onSelect}
      className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md hover:border-indigo-300 transition cursor-pointer group"
    >
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 line-clamp-1">{document.title}</h3>
          <p className="text-sm text-gray-500 mt-1">{document.fileName}</p>
        </div>
        <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusClass}`}>
          {document.status || 'PENDING'}
        </span>
      </div>
      <div className="flex items-center justify-between text-xs text-gray-500 mt-3">
        <span>{formatFileSize(document.fileSize || 0)}</span>
        <span>{formatDate(document.uploadedAt)}</span>
        <span>{document.chunkCount || 0} chunks</span>
      </div>
      <div className="mt-4 flex gap-2">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onProcess();
          }}
          className="flex-1 px-3 py-2 text-xs font-medium text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded border border-indigo-200 transition"
          disabled={(document.status || 'PENDING') === 'PROCESSING'}
        >
          Process
        </button>
      </div>
    </div>
  );
}
