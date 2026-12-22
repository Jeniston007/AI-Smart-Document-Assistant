import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../store/AppContext';
import { CloudUpload, FileText } from 'lucide-react';
import { validateDocument } from '../../utils/validation';

export function DocumentUpload({ onSuccess }) {
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    fileName: '',
    fileType: '',
    fileSize: 0,
  });
  const [file, setFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const { setNotification } = useApp();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setFormData((prev) => ({
        ...prev,
        fileName: selectedFile.name,
        fileType: selectedFile.type,
        fileSize: selectedFile.size,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validation = validateDocument(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setSubmitting(true);
    try {
      const formPayload = new FormData();
      formPayload.append('title', formData.title);
      formPayload.append('content', formData.content);
      formPayload.append('file', file);

      await new Promise((r) => setTimeout(r, 800));
      const result = { id: Date.now(), ...formData, fileName: file?.name };
      setNotification('Document uploaded successfully', 'success');
      if (onSuccess) onSuccess(result);
      navigate('/documents');
    } catch (error) {
      setNotification('Upload failed. Please try again.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-xl shadow border border-gray-200 p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
            <CloudUpload size={20} />
          </div>
          <h2 className="text-xl font-bold text-gray-900">Upload Document</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Document Title</label>
              <input
                name="title"
                value={formData.title}
                onChange={handleChange}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition ${errors.title ? 'border-red-500' : 'border-gray-300'}`}
                placeholder="Enter document title"
              />
              {errors.title && <p className="text-xs text-red-600">{errors.title}</p>}
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">File Type</label>
              <input
                name="fileType"
                value={formData.fileType}
                onChange={handleChange}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition ${errors.fileType ? 'border-red-500' : 'border-gray-300'}`}
                placeholder="e.g. pdf, docx, txt"
              />
              {errors.fileType && <p className="text-xs text-red-600">{errors.fileType}</p>}
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Document Content</label>
            <textarea
              name="content"
              value={formData.content}
              onChange={handleChange}
              rows={10}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition ${errors.content ? 'border-red-500' : 'border-gray-300'}`}
              placeholder="Paste or type document content here..."
            />
            {errors.content && <p className="text-xs text-red-600">{errors.content}</p>}
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Upload File</label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 flex items-center gap-3 text-center hover:border-indigo-300 transition cursor-pointer group">
              <CloudUpload size={24} className="text-gray-400 group-hover:text-indigo-600" />
              <div className="text-left">
                <p className="text-sm font-medium text-gray-900">Choose a file</p>
                <p className="text-xs text-gray-500">PDF, DOCX, TXT up to 10MB</p>
              </div>
              <input
                type="file"
                onChange={handleFileChange}
                className="hidden"
                accept=".pdf,.docx,.txt"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 px-6 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white font-medium rounded-lg transition flex items-center justify-center gap-2"
          >
            {submitting ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Uploading...
              </>
            ) : (
              <>
                <FileText size={18} />
                Upload Document
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
