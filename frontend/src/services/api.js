const API_BASE = 'http://localhost:8080/api';

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const documentService = {
  async uploadDocument(formData) {
    await delay(800);
    return {
      id: Date.now(),
      title: formData.get('title') || 'Untitled Document',
      fileName: formData.get('file')?.name || 'document.txt',
      fileType: formData.get('file')?.type || 'text/plain',
      fileSize: formData.get('file')?.size || 0,
      status: 'PENDING',
      uploadedAt: new Date().toISOString(),
      chunkCount: 0,
    };
  },

  async getDocuments() {
    await delay(400);
    return JSON.parse(localStorage.getItem('asd_documents') || '[]');
  },

  async getDocumentById(id) {
    await delay(300);
    const documents = JSON.parse(localStorage.getItem('asd_documents') || '[]');
    return documents.find((d) => d.id === parseInt(id)) || null;
  },

  async updateDocument(id, data) {
    await delay(500);
    return { id, ...data };
  },

  async deleteDocument(id) {
    await delay(400);
    return { success: true };
  },

  async processDocument(id) {
    await delay(1200);
    return { id, status: 'COMPLETED', processedAt: new Date().toISOString() };
  },
};

export const searchService = {
  async searchDocuments(query) {
    await delay(500);
    const documents = JSON.parse(localStorage.getItem('asd_documents') || '[]');
    const q = query.toLowerCase();
    return documents.filter(
      (d) => d.title.toLowerCase().includes(q) || d.fileName.toLowerCase().includes(q)
    );
  },

  async semanticSearch(query) {
    await delay(700);
    const documents = JSON.parse(localStorage.getItem('asd_documents') || '[]');
    const q = query.toLowerCase();
    return documents.filter(
      (d) => d.title.toLowerCase().includes(q) || d.fileName.toLowerCase().includes(q)
    );
  },
};

export const userService = {
  async register(userData) {
    await delay(600);
    return { id: Date.now(), ...userData };
  },

  async login(credentials) {
    await delay(600);
    return { id: 1, username: credentials.username, email: credentials.email, token: 'mock-token' };
  },

  async logout() {
    await delay(300);
    return { success: true };
  },
};

export { API_BASE };
