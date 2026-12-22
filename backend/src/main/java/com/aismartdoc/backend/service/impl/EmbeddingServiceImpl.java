package com.aismartdoc.backend.service.impl;

import com.aismartdoc.backend.exception.ResourceNotFoundException;
import com.aismartdoc.backend.model.DocumentChunk;
import com.aismartdoc.backend.repository.DocumentChunkRepository;
import com.aismartdoc.backend.service.EmbeddingService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional
public class EmbeddingServiceImpl implements EmbeddingService {

    private final DocumentChunkRepository chunkRepository;

    @Override
    public String generateEmbedding(String text) {
        if (text == null || text.isEmpty()) {
            return "[]";
        }
        return "mock-embedding:" + text.hashCode();
    }

    @Override
    public double[] generateEmbeddingVector(String text) {
        if (text == null || text.isEmpty()) {
            return new double[0];
        }
        double[] vector = new double[128];
        for (int i = 0; i < vector.length; i++) {
            vector[i] = Math.sin((text.hashCode() + i) * 0.01);
        }
        return vector;
    }

    @Override
    public double cosineSimilarity(double[] vectorA, double[] vectorB) {
        if (vectorA.length != vectorB.length || vectorA.length == 0) {
            return 0.0;
        }
        double dotProduct = 0.0;
        double normA = 0.0;
        double normB = 0.0;
        for (int i = 0; i < vectorA.length; i++) {
            dotProduct += vectorA[i] * vectorB[i];
            normA += Math.pow(vectorA[i], 2);
            normB += Math.pow(vectorB[i], 2);
        }
        if (normA == 0.0 || normB == 0.0) {
            return 0.0;
        }
        return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
    }

    @Override
    public void regenerateEmbeddingForChunk(Long chunkId) {
        DocumentChunk chunk = chunkRepository.findById(chunkId)
                .orElseThrow(() -> new ResourceNotFoundException("Chunk not found with id: " + chunkId));

        String embedding = generateEmbedding(chunk.getContent());
        chunk.setEmbeddingVector(embedding);
        chunkRepository.save(chunk);
    }
}
