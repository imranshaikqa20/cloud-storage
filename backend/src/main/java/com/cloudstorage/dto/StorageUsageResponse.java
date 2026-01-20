package com.cloudstorage.dto;

public class StorageUsageResponse {

    private long usedBytes;
    private long totalBytes;
    private int percentage;

    /* ================= CONSTRUCTOR ================= */

    public StorageUsageResponse(long usedBytes, long totalBytes) {
        this.usedBytes = usedBytes;
        this.totalBytes = totalBytes;

        if (totalBytes <= 0) {
            this.percentage = 0;
        } else {
            this.percentage = (int) Math.min(
                    100,
                    (usedBytes * 100) / totalBytes
            );
        }
    }

    /* ================= GETTERS ================= */

    public long getUsedBytes() {
        return usedBytes;
    }

    public long getTotalBytes() {
        return totalBytes;
    }

    public int getPercentage() {
        return percentage;
    }
}
