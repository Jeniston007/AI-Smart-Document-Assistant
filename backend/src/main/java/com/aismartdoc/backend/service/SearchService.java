package com.aismartdoc.backend.service;

import com.aismartdoc.backend.model.Document;
import com.aismartdoc.backend.model.dto.DocumentResponse;

import java.util.List;

public interface SearchService {
    List<DocumentResponse> searchDocuments(String query, Long userId);

    List<DocumentResponse> semanticSearch(String query, Long userId, Double threshold);

    List<Document> findDocumentsByKeyword(String keyword);
}
