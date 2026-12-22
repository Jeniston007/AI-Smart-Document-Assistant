package com.aismartdoc.backend.controller;

import com.aismartdoc.backend.model.DocumentChunk;
import com.aismartdoc.backend.model.dto.ChunkRequest;
import com.aismartdoc.backend.service.ChunkService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/chunks")
@RequiredArgsConstructor
public class ChunkController {

    private final ChunkService chunkService;

    @PostMapping("/document/{documentId}/chunk")
    public ResponseEntity<List<DocumentChunk>> chunkDocument(
            @PathVariable Long documentId,
            @RequestParam Integer chunkSize) {
        List<DocumentChunk> chunks = chunkService.chunkDocument(documentId, chunkSize);
        return ResponseEntity.ok(chunks);
    }

    @PostMapping
    public ResponseEntity<DocumentChunk> createChunk(@Valid @RequestBody ChunkRequest request) {
        DocumentChunk chunk = chunkService.createChunk(request);
        return ResponseEntity.ok(chunk);
    }

    @GetMapping("/document/{documentId}")
    public ResponseEntity<List<DocumentChunk>> getChunksByDocumentId(@PathVariable Long documentId) {
        List<DocumentChunk> chunks = chunkService.getChunksByDocumentId(documentId);
        return ResponseEntity.ok(chunks);
    }

    @DeleteMapping("/document/{documentId}")
    public ResponseEntity<Void> deleteChunksByDocumentId(@PathVariable Long documentId) {
        chunkService.deleteChunksByDocumentId(documentId);
        return ResponseEntity.noContent().build();
    }

    @PutMapping("/document/{documentId}/chunk/{chunkIndex}/regenerate")
    public ResponseEntity<DocumentChunk> regenerateChunk(
            @PathVariable Long documentId,
            @PathVariable Integer chunkIndex) {
        DocumentChunk chunk = chunkService.regenerateChunk(documentId, chunkIndex);
        return ResponseEntity.ok(chunk);
    }
}
