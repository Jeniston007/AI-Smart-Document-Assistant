package com.aismartdoc.backend.controller;

import com.aismartdoc.backend.model.Document;
import com.aismartdoc.backend.model.dto.DocumentResponse;
import com.aismartdoc.backend.service.SearchService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/search")
@RequiredArgsConstructor
public class SearchController {

    private final SearchService searchService;

    @GetMapping
    public ResponseEntity<List<DocumentResponse>> searchDocuments(
            @RequestParam String query,
            @RequestParam Long userId) {
        List<DocumentResponse> results = searchService.searchDocuments(query, userId);
        return ResponseEntity.ok(results);
    }

    @GetMapping("/semantic")
    public ResponseEntity<List<DocumentResponse>> semanticSearch(
            @RequestParam String query,
            @RequestParam Long userId,
            @RequestParam(required = false) Double threshold) {
        Double thresh = threshold != null ? threshold : 0.5;
        List<DocumentResponse> results = searchService.semanticSearch(query, userId, thresh);
        return ResponseEntity.ok(results);
    }

    @GetMapping("/keyword")
    public ResponseEntity<List<Document>> findDocumentsByKeyword(@RequestParam String keyword) {
        List<Document> results = searchService.findDocumentsByKeyword(keyword);
        return ResponseEntity.ok(results);
    }
}
