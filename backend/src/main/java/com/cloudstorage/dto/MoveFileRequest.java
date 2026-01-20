package com.cloudstorage.dto;

import java.util.UUID;

public class MoveFileRequest {

    private UUID targetFolderId;

    public UUID getTargetFolderId() {
        return targetFolderId;
    }

    public void setTargetFolderId(UUID targetFolderId) {
        this.targetFolderId = targetFolderId;
    }
}
