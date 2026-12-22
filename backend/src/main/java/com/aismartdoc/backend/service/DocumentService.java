package com.aismartdoc.backend.service;

import com.aismartdoc.backend.model.Document;
import com.aismartdoc.backend.model.dto.DocumentRequest;
import com.aismartdoc.backend.model.dto.DocumentResponse;

import java.util.List;

public interface DocumentService {
    DocumentResponse uploadDocument(DocumentRequest request, Long userId);

    DocumentResponse getDocumentById(Long documentId);

    List<DocumentResponse> getDocumentsByUserId(Long userId);

    DocumentResponse updateDocument(Long documentId, DocumentRequest request);

    void deleteDocument(Long documentId);

    DocumentResponse processDocument(Long documentId);

    List<DocumentResponse> getDocumentsByStatus(com.aismartdoc.backend.model.ProcessingStatus status);
}
