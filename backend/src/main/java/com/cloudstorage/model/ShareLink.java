package com.cloudstorage.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "file_share_links")
public class ShareLink {

    @Id
    @GeneratedValue
    private UUID id;

    // 🔗 File being shared
    @Column(name = "file_id", nullable = false)
    private UUID fileId;

    // 🔐 Secure token
    @Column(nullable = false, unique = true)
    private String token;

    // ⏳ Expiry
    @Column(name = "expires_at", nullable = false)
    private LocalDateTime expiresAt;

    // 👁 VIEW or ✏ EDIT
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private SharePermission permission;

    /* ===== getters & setters ===== */

    public UUID getId() {
        return id;
    }

    public UUID getFileId() {
        return fileId;
    }

    public void setFileId(UUID fileId) {
        this.fileId = fileId;
    }

    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }

    public LocalDateTime getExpiresAt() {
        return expiresAt;
    }

    public void setExpiresAt(LocalDateTime expiresAt) {
        this.expiresAt = expiresAt;
    }

    public SharePermission getPermission() {
        return permission;
    }

    public void setPermission(SharePermission permission) {
        this.permission = permission;
    }
}
