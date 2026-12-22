package com.aismartdoc.backend.service.impl;

import com.aismartdoc.backend.exception.ResourceNotFoundException;
import com.aismartdoc.backend.model.Document;
import com.aismartdoc.backend.model.DocumentChunk;
import com.aismartdoc.backend.model.dto.ChunkRequest;
import com.aismartdoc.backend.repository.DocumentChunkRepository;
import com.aismartdoc.backend.repository.DocumentRepository;
import com.aismartdoc.backend.service.ChunkService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.IntStream;

@Service
@RequiredArgsConstructor
@Transactional
public class ChunkServiceImpl implements ChunkService {

    private final DocumentRepository documentRepository;
    private final DocumentChunkRepository chunkRepository;

    @Override
    public List<DocumentChunk> chunkDocument(Long documentId, Integer chunkSize) {
        Document document = documentRepository.findById(documentId)
                .orElseThrow(() -> new ResourceNotFoundException("Document not found with id: " + documentId));

        chunkRepository.deleteByDocumentId(documentId);

        String content = document.getContent();
        List<String> chunks = splitIntoChunks(content, chunkSize);

        return IntStream.range(0, chunks.size())
                .mapToObj(i -> DocumentChunk.builder()
                        .document(document)
                        .chunkIndex(i)
                        .content(chunks.get(i))
                        .build())
                .map(chunkRepository::save)
                .toList();
    }

    @Override
    public DocumentChunk createChunk(ChunkRequest request) {
        Document document = documentRepository.findById(request.getDocumentId())
                .orElseThrow(() -> new ResourceNotFoundException("Document not found with id: " + request.getDocumentId()));

        DocumentChunk chunk = DocumentChunk.builder()
                .document(document)
                .chunkIndex(request.getChunkIndex())
                .content(request.getContent())
                .build();

        return chunkRepository.save(chunk);
    }

    @Override
    public List<DocumentChunk> getChunksByDocumentId(Long documentId) {
        return chunkRepository.findByDocumentIdOrderByChunkIndexAsc(documentId);
    }

    @Override
    public void deleteChunksByDocumentId(Long documentId) {
        chunkRepository.deleteByDocumentId(documentId);
    }

    @Override
    public DocumentChunk regenerateChunk(Long documentId, Integer chunkIndex) {
        Document document = documentRepository.findById(documentId)
                .orElseThrow(() -> new ResourceNotFoundException("Document not found with id: " + documentId));

        DocumentChunk existing = chunkRepository.findByDocumentIdAndChunkIndex(documentId, chunkIndex)
                .orElseThrow(() -> new ResourceNotFoundException("Chunk not found"));

        String content = existing.getContent();
        List<String> chunks = splitIntoChunks(content, 1000);

        if (chunkIndex < chunks.size()) {
            existing.setContent(chunks.get(chunkIndex));
            return chunkRepository.save(existing);
        }

        throw new ResourceNotFoundException("Chunk index out of bounds");
    }

    private List<String> splitIntoChunks(String content, Integer chunkSize) {
        if (content == null || content.isEmpty()) {
            return List.of();
        }
        return IntStream.range(0, (content.length() + chunkSize - 1) / chunkSize)
                .mapToObj(i -> content.substring(i * chunkSize, Math.min((i + 1) * chunkSize, content.length())))
                .toList();
    }
}
