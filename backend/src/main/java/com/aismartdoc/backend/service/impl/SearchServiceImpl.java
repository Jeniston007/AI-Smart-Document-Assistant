package com.aismartdoc.backend.service.impl;

import com.aismartdoc.backend.model.Document;
import com.aismartdoc.backend.model.dto.DocumentResponse;
import com.aismartdoc.backend.repository.DocumentRepository;
import com.aismartdoc.backend.service.DocumentService;
import com.aismartdoc.backend.service.SearchService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class SearchServiceImpl implements SearchService {

    private final DocumentRepository documentRepository;
    private final DocumentService documentService;

    @Override
    public List<DocumentResponse> searchDocuments(String query, Long userId) {
        List<Document> documents = documentRepository.findDocumentsByKeywordContaining(userId, query);
        return documents.stream()
                .map(doc -> {
                    DocumentResponse response = new DocumentResponse();
                    response.setId(doc.getId());
                    response.setTitle(doc.getTitle());
                    response.setFileName(doc.getFileName());
                    response.setFileType(doc.getFileType());
                    response.setFileSize(doc.getFileSize());
                    response.setStatus(doc.getStatus());
                    response.setUploadedAt(doc.getUploadedAt());
                    response.setProcessedAt(doc.getProcessedAt());
                    response.setChunkCount(doc.getChunks() != null ? doc.getChunks().size() : 0);
                    return response;
                })
                .collect(Collectors.toList());
    }

    @Override
    public List<DocumentResponse> semanticSearch(String query, Long userId, Double threshold) {
        List<Document> documents = documentRepository.findByUserId(userId);
        return documents.stream()
                .filter(doc -> doc.getContent() != null && doc.getContent().toLowerCase().contains(query.toLowerCase()))
                .map(doc -> {
                    DocumentResponse response = new DocumentResponse();
                    response.setId(doc.getId());
                    response.setTitle(doc.getTitle());
                    response.setFileName(doc.getFileName());
                    response.setFileType(doc.getFileType());
                    response.setFileSize(doc.getFileSize());
                    response.setStatus(doc.getStatus());
                    response.setUploadedAt(doc.getUploadedAt());
                    response.setProcessedAt(doc.getProcessedAt());
                    response.setChunkCount(doc.getChunks() != null ? doc.getChunks().size() : 0);
                    return response;
                })
                .collect(Collectors.toList());
    }

    @Override
    public List<Document> findDocumentsByKeyword(String keyword) {
        return documentRepository.findAll().stream()
                .filter(doc -> doc.getContent() != null && doc.getContent().toLowerCase().contains(keyword.toLowerCase()))
                .collect(Collectors.toList());
    }
}
