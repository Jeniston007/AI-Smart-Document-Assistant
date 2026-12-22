package com.aismartdoc.backend.controller;

import com.aismartdoc.backend.model.dto.DocumentRequest;
import com.aismartdoc.backend.model.dto.DocumentResponse;
import com.aismartdoc.backend.service.DocumentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/documents")
@RequiredArgsConstructor
public class DocumentController {

    private final DocumentService documentService;

    @PostMapping
    public ResponseEntity<DocumentResponse> uploadDocument(
            @Valid @RequestBody DocumentRequest request,
            @RequestParam Long userId) {
        DocumentResponse response = documentService.uploadDocument(request, userId);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{id}")
    public ResponseEntity<DocumentResponse> getDocumentById(@PathVariable Long id) {
        DocumentResponse response = documentService.getDocumentById(id);
        return ResponseEntity.ok(response);
    }

    @GetMapping
    public ResponseEntity<List<DocumentResponse>> getDocumentsByUserId(@RequestParam Long userId) {
        List<DocumentResponse> responses = documentService.getDocumentsByUserId(userId);
        return ResponseEntity.ok(responses);
    }

    @PutMapping("/{id}")
    public ResponseEntity<DocumentResponse> updateDocument(
            @PathVariable Long id,
            @Valid @RequestBody DocumentRequest request) {
        DocumentResponse response = documentService.updateDocument(id, request);
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteDocument(@PathVariable Long id) {
        documentService.deleteDocument(id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/{id}/process")
    public ResponseEntity<DocumentResponse> processDocument(@PathVariable Long id) {
        DocumentResponse response = documentService.processDocument(id);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/status/{status}")
    public ResponseEntity<List<DocumentResponse>> getDocumentsByStatus(@PathVariable String status) {
        com.aismartdoc.backend.model.ProcessingStatus processingStatus =
                com.aismartdoc.backend.model.ProcessingStatus.valueOf(status);
        List<DocumentResponse> responses = documentService.getDocumentsByStatus(processingStatus);
        return ResponseEntity.ok(responses);
    }
}
