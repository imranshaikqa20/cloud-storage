package com.cloudstorage.dto;

import java.time.LocalDateTime;

public class ShareLinkDTO {

    private String url;
    private String permission;
    private LocalDateTime expiresAt;

    public ShareLinkDTO() {}

    public ShareLinkDTO(String url, String permission, LocalDateTime expiresAt) {
        this.url = url;
        this.permission = permission;
        this.expiresAt = expiresAt;
    }

    public String getUrl() {
        return url;
    }

    public String getPermission() {
        return permission;
    }

    public LocalDateTime getExpiresAt() {
        return expiresAt;
    }

    public void setUrl(String url) {
        this.url = url;
    }

    public void setPermission(String permission) {
        this.permission = permission;
    }

    public void setExpiresAt(LocalDateTime expiresAt) {
        this.expiresAt = expiresAt;
    }
}
