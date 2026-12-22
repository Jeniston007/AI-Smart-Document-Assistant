package com.aismartdoc.backend.service.impl;

import com.aismartdoc.backend.exception.ResourceNotFoundException;
import com.aismartdoc.backend.model.Document;
import com.aismartdoc.backend.model.ProcessingStatus;
import com.aismartdoc.backend.model.User;
import com.aismartdoc.backend.model.dto.DocumentRequest;
import com.aismartdoc.backend.model.dto.DocumentResponse;
import com.aismartdoc.backend.repository.DocumentRepository;
import com.aismartdoc.backend.repository.UserRepository;
import com.aismartdoc.backend.service.ChunkService;
import com.aismartdoc.backend.service.DocumentService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class DocumentServiceImpl implements DocumentService {

    private final DocumentRepository documentRepository;
    private final UserRepository userRepository;
    private final ChunkService chunkService;

    @Override
    public DocumentResponse uploadDocument(DocumentRequest request, Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + userId));

        Document document = Document.builder()
                .title(request.getTitle())
                .content(request.getContent())
                .fileName(request.getFileName())
                .fileType(request.getFileType())
                .fileSize(request.getFileSize())
                .status(ProcessingStatus.PENDING)
                .user(user)
                .build();

        Document saved = documentRepository.save(document);
        return mapToResponse(saved);
    }

    @Override
    public DocumentResponse getDocumentById(Long documentId) {
        Document document = documentRepository.findById(documentId)
                .orElseThrow(() -> new ResourceNotFoundException("Document not found with id: " + documentId));
        return mapToResponse(document);
    }

    @Override
    public List<DocumentResponse> getDocumentsByUserId(Long userId) {
        List<Document> documents = documentRepository.findByUserId(userId);
        return documents.stream().map(this::mapToResponse).collect(Collectors.toList());
    }

    @Override
    public DocumentResponse updateDocument(Long documentId, DocumentRequest request) {
        Document document = documentRepository.findById(documentId)
                .orElseThrow(() -> new ResourceNotFoundException("Document not found with id: " + documentId));

        document.setTitle(request.getTitle());
        document.setContent(request.getContent());
        document.setFileName(request.getFileName());
        document.setFileType(request.getFileType());
        document.setFileSize(request.getFileSize());
        document.setStatus(ProcessingStatus.PENDING);

        Document updated = documentRepository.save(document);
        return mapToResponse(updated);
    }

    @Override
    public void deleteDocument(Long documentId) {
        if (!documentRepository.existsById(documentId)) {
            throw new ResourceNotFoundException("Document not found with id: " + documentId);
        }
        documentRepository.deleteById(documentId);
    }

    @Override
    public DocumentResponse processDocument(Long documentId) {
        Document document = documentRepository.findById(documentId)
                .orElseThrow(() -> new ResourceNotFoundException("Document not found with id: " + documentId));

        document.setStatus(ProcessingStatus.PROCESSING);
        documentRepository.save(document);

        chunkService.chunkDocument(documentId, 1000);

        document.setStatus(ProcessingStatus.COMPLETED);
        document.setProcessedAt(java.time.LocalDateTime.now());
        Document processed = documentRepository.save(document);

        return mapToResponse(processed);
    }

    @Override
    public List<DocumentResponse> getDocumentsByStatus(ProcessingStatus status) {
        List<Document> documents = documentRepository.findByStatus(status);
        return documents.stream().map(this::mapToResponse).collect(Collectors.toList());
    }

    private DocumentResponse mapToResponse(Document document) {
        DocumentResponse response = new DocumentResponse();
        response.setId(document.getId());
        response.setTitle(document.getTitle());
        response.setFileName(document.getFileName());
        response.setFileType(document.getFileType());
        response.setFileSize(document.getFileSize());
        response.setStatus(document.getStatus());
        response.setUploadedAt(document.getUploadedAt());
        response.setProcessedAt(document.getProcessedAt());
        response.setChunkCount(document.getChunks() != null ? document.getChunks().size() : 0);
        return response;
    }
}
