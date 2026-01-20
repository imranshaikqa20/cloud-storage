package com.cloudstorage.dto;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

public record FolderTreeResponse(
        UUID id,
        String name,
        LocalDateTime createdAt,
        List<FolderTreeResponse> children
) {}
