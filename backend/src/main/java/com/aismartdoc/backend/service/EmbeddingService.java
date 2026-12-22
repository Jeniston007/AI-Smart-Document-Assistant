package com.aismartdoc.backend.service;

import com.aismartdoc.backend.model.DocumentChunk;

public interface EmbeddingService {
    String generateEmbedding(String text);

    double[] generateEmbeddingVector(String text);

    double cosineSimilarity(double[] vectorA, double[] vectorB);

    void regenerateEmbeddingForChunk(Long chunkId);
}
