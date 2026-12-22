import { DocumentUpload } from '../components/document/DocumentUpload';
import { DocumentList } from '../components/document/DocumentList';
import { useApp } from '../store/AppContext';

export function Dashboard() {
  const { documents, dispatch } = useApp();

  const handleAddDocument = (doc) => {
    dispatch({ type: 'ADD_DOCUMENT', payload: doc });
    const saved = JSON.parse(localStorage.getItem('asd_documents') || '[]');
    saved.push(doc);
    localStorage.setItem('asd_documents', JSON.stringify(saved));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500">Manage your documents here</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow border border-gray-200">
          <div className="text-3xl font-bold text-indigo-600">{documents.length}</div>
          <p className="text-gray-500 mt-2">Total Documents</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow border border-gray-200">
          <div className="text-3xl font-bold text-green-600">
            {documents.filter((d) => d.status === 'COMPLETED').length}
          </div>
          <p className="text-gray-500 mt-2">Processed</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow border border-gray-200">
          <div className="text-3xl font-bold text-yellow-600">
            {documents.filter((d) => d.status === 'PENDING').length}
          </div>
          <p className="text-gray-500 mt-2">Pending</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <DocumentList documents={documents} />
        </div>
        <div>
          <DocumentUpload onSuccess={handleAddDocument} />
        </div>
      </div>
    </div>
  );
}
