package com.cloudstorage.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.*;
import java.util.UUID;

@Service
public class FileStorageService {

    /**
     * Example:
     * file.upload-dir=uploads
     */
    @Value("${file.upload-dir}")
    private String uploadDir;

    /* =====================================================
       Resolve & ensure upload root directory
       ===================================================== */
    private Path getRootPath() {
        try {
            Path root = Paths.get(uploadDir)
                    .toAbsolutePath()
                    .normalize();

            Files.createDirectories(root);
            return root;
        } catch (IOException e) {
            throw new RuntimeException("Could not initialize storage directory", e);
        }
    }

    /* =====================================================
       Store file and return stored filename
       ===================================================== */
    public String store(MultipartFile file) throws IOException {

        if (file == null || file.isEmpty()) {
            throw new RuntimeException("Cannot store empty file");
        }

        String originalFilename =
                StringUtils.cleanPath(file.getOriginalFilename());

        if (originalFilename.contains("..")) {
            throw new RuntimeException("Invalid file name: " + originalFilename);
        }

        String storedName =
                UUID.randomUUID() + "_" + originalFilename;

        Path targetLocation =
                getRootPath().resolve(storedName);

        Files.copy(
                file.getInputStream(),
                targetLocation,
                StandardCopyOption.REPLACE_EXISTING
        );

        return storedName;
    }

    /* =====================================================
       Load file for download / preview
       ===================================================== */
    public Path load(String storedName) {
        return getRootPath()
                .resolve(storedName)
                .normalize();
    }

    /* =====================================================
       Delete file physically
       ===================================================== */
    public void delete(String storedName) {
        try {
            Path path = getRootPath().resolve(storedName);
            Files.deleteIfExists(path);
        } catch (IOException e) {
            throw new RuntimeException("Failed to delete file: " + storedName, e);
        }
    }

    /* =====================================================
       Expose storage root path (🔥 IMPORTANT)
       ===================================================== */
    public String getStoragePath() {
        return getRootPath().toString();
    }
}
