package com.aismartdoc.backend.model.dto;

import lombok.Data;

@Data
public class ChunkRequest {
    private Long documentId;
    private Integer chunkIndex;
    private String content;
}
