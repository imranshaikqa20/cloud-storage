package com.cloudstorage.model;

public enum SharePermission {

    VIEW,   // can download
    EDIT;   // future: allow upload/replace

    public boolean canDownload() {
        return true;
    }

    public boolean canEdit() {
        return this == EDIT;
    }
}
