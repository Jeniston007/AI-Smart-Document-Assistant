package com.aismartdoc.backend.model.dto;

import com.aismartdoc.backend.model.ProcessingStatus;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class DocumentResponse {
    private Long id;
    private String title;
    private String fileName;
    private String fileType;
    private Long fileSize;
    private ProcessingStatus status;
    private LocalDateTime uploadedAt;
    private LocalDateTime processedAt;
    private Integer chunkCount;
}
