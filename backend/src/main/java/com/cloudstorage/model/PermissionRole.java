package com.cloudstorage.model;

/**
 * This enum MUST match the values stored in DB:
 * VIEW, EDIT, OWNER
 */
public enum PermissionRole {

    VIEW,
    EDIT,
    OWNER;

    /* 👁 Who can view & download */
    public boolean canView() {
        return this == VIEW || this == EDIT || this == OWNER;
    }

    /* ✏ Who can rename, move, etc */
    public boolean canEdit() {
        return this == EDIT || this == OWNER;
    }

    /* 🗑 Who can delete */
    public boolean canDelete() {
        return this == OWNER;
    }
}
