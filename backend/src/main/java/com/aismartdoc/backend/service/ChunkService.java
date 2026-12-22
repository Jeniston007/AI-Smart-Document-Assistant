package com.aismartdoc.backend.service;

import com.aismartdoc.backend.model.DocumentChunk;
import com.aismartdoc.backend.model.dto.ChunkRequest;

import java.util.List;

public interface ChunkService {
    List<DocumentChunk> chunkDocument(Long documentId, Integer chunkSize);

    DocumentChunk createChunk(ChunkRequest request);

    List<DocumentChunk> getChunksByDocumentId(Long documentId);

    void deleteChunksByDocumentId(Long documentId);

    DocumentChunk regenerateChunk(Long documentId, Integer chunkIndex);
}
