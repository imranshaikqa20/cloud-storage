package com.cloudstorage.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Entity
@Table(
        name = "folders",
        uniqueConstraints = {
                @UniqueConstraint(columnNames = {"name", "parent_id", "owner_id"})
        }
)
public class Folder {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false)
    private String name;

    // 🗑 Soft delete (Google Drive style)
    @Column(nullable = false)
    private boolean deleted = false;

    private LocalDateTime deletedAt;

    // 👤 Owner of the folder
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "owner_id", nullable = false)
    private User owner;

    // 📁 Parent folder (NULL for root)
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "parent_id")
    private Folder parent;

    // 🌳 Child folders
    @OneToMany(mappedBy = "parent", cascade = CascadeType.ALL)
    private List<Folder> children;

    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt = LocalDateTime.now();

    /* ================= GETTERS ================= */

    public UUID getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public boolean isDeleted() {
        return deleted;
    }

    public LocalDateTime getDeletedAt() {
        return deletedAt;
    }

    public Folder getParent() {
        return parent;
    }

    public User getOwner() {
        return owner;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public List<Folder> getChildren() {
        return children;
    }

    /* ================= SETTERS ================= */

    public void setName(String name) {
        this.name = name;
    }

    public void setDeleted(boolean deleted) {
        this.deleted = deleted;
    }

    public void setDeletedAt(LocalDateTime deletedAt) {
        this.deletedAt = deletedAt;
    }

    public void setParent(Folder parent) {
        this.parent = parent;
    }

    public void setOwner(User owner) {
        this.owner = owner;
    }

    public void setChildren(List<Folder> children) {
        this.children = children;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}
