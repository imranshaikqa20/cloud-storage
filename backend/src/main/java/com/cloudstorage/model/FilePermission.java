package com.cloudstorage.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(
        name = "file_permissions",
        uniqueConstraints = @UniqueConstraint(columnNames = {"file_id", "user_id"})
)
public class FilePermission {

    /* ===============================
            PRIMARY KEY
       =============================== */
    @Id
    @GeneratedValue
    private UUID id;

    /* ===============================
            FILE
       =============================== */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "file_id", nullable = false)
    private File file;

    /* ===============================
            USER
       =============================== */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    /* ===============================
            ROLE
            VIEW | EDIT | OWNER
       =============================== */
    @Column(nullable = false)
    private String role;

    /* ===============================
            ⭐ STARRED (per user)
       =============================== */
    @Column(nullable = false)
    private boolean starred = false;

    /* ===============================
            CREATED AT
       =============================== */
    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt = LocalDateTime.now();

    /* ===============================
            🗑 TRASH (per user)
       =============================== */
    @Column(nullable = false)
    private boolean deleted = false;

    @Column(name = "deleted_at")
    private LocalDateTime deletedAt;

    /* ===============================
            GETTERS & SETTERS
       =============================== */

    public UUID getId() {
        return id;
    }

    public File getFile() {
        return file;
    }

    public void setFile(File file) {
        this.file = file;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    /* ⭐ STAR */

    public boolean isStarred() {
        return starred;
    }

    public void setStarred(boolean starred) {
        this.starred = starred;
    }

    /* 🗑 TRASH */

    public boolean isDeleted() {
        return deleted;
    }

    public void setDeleted(boolean deleted) {
        this.deleted = deleted;
    }

    public LocalDateTime getDeletedAt() {
        return deletedAt;
    }

    public void setDeletedAt(LocalDateTime deletedAt) {
        this.deletedAt = deletedAt;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
}
