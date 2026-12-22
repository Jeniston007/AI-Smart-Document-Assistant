import { DocumentUpload } from '../components/document/DocumentUpload';
import { useApp } from '../store/AppContext';

export function DocumentsPage() {
  const { documents, dispatch } = useApp();

  const handleAddDocument = (doc) => {
    dispatch({ type: 'ADD_DOCUMENT', payload: doc });
    const saved = JSON.parse(localStorage.getItem('asd_documents') || '[]');
    saved.push(doc);
    localStorage.setItem('asd_documents', JSON.stringify(saved));
  };

  return (
    <div className="max-w-6xl mx-auto py-8">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Documents</h1>
          <p className="text-gray-500">All your uploaded documents</p>
        </div>
      </div>

      <DocumentList documents={documents} />
      <div className="mt-8">
        <DocumentUpload onSuccess={handleAddDocument} />
      </div>
    </div>
  );
}
