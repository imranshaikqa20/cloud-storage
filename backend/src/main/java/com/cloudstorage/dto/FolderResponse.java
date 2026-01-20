package com.cloudstorage.dto;

import java.time.LocalDateTime;
import java.util.UUID;

public record FolderResponse(
        UUID id,
        String name,
        UUID parentId,
        LocalDateTime createdAt
) {}
