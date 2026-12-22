package com.aismartdoc.backend.model.dto;

import lombok.Data;

@Data
public class DocumentRequest {
    private String title;
    private String content;
    private String fileName;
    private String fileType;
    private Long fileSize;
}
