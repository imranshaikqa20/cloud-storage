package com.cloudstorage.dto;

import java.time.LocalDateTime;
import java.util.UUID;

public class FileResponse {

    private UUID id;
    private String name;
    private long size;
    private String contentType;
    private LocalDateTime createdAt;
    private LocalDateTime deletedAt;

    // ⭐ Per-user starred flag
    private boolean starred;

    /* ================= CONSTRUCTOR ================= */

    public FileResponse(
            UUID id,
            String name,
            long size,
            String contentType,
            LocalDateTime createdAt,
            LocalDateTime deletedAt,
            boolean starred
    ) {
        this.id = id;
        this.name = name;
        this.size = size;
        this.contentType = contentType;
        this.createdAt = createdAt;
        this.deletedAt = deletedAt;
        this.starred = starred;
    }

    /* ================= GETTERS ================= */

    public UUID getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public long getSize() {
        return size;
    }

    public String getContentType() {
        return contentType;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public LocalDateTime getDeletedAt() {
        return deletedAt;
    }

    public boolean isStarred() {
        return starred;
    }
}
