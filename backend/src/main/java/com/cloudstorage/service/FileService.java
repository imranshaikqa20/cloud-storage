package com.cloudstorage.service;

import com.cloudstorage.dto.FileResponse;
import com.cloudstorage.dto.StorageUsageResponse;
import com.cloudstorage.model.*;
import com.cloudstorage.repository.FilePermissionRepository;
import com.cloudstorage.repository.FileRepository;
import com.cloudstorage.repository.FolderRepository;
import com.cloudstorage.repository.UserRepository;
import jakarta.transaction.Transactional;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@Transactional
public class FileService {

    private final FileRepository fileRepo;
    private final FolderRepository folderRepo;
    private final UserRepository userRepo;
    private final FileStorageService storageService;
    private final FilePermissionRepository permissionRepo;

    public FileService(
            FileRepository fileRepo,
            FolderRepository folderRepo,
            UserRepository userRepo,
            FileStorageService storageService,
            FilePermissionRepository permissionRepo
    ) {
        this.fileRepo = fileRepo;
        this.folderRepo = folderRepo;
        this.userRepo = userRepo;
        this.storageService = storageService;
        this.permissionRepo = permissionRepo;
    }

    /* =====================================================
                       HELPERS
       ===================================================== */

    private User getUser(String email) {
        return userRepo.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    public File getFile(UUID id) {
        return fileRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("File not found"));
    }

    private FilePermission getPermission(File file, User user) {
        return permissionRepo.findByFileAndUser(file, user)
                .orElseThrow(() -> new RuntimeException("No permission"));
    }

    private PermissionRole roleOf(FilePermission p) {
        return PermissionRole.valueOf(p.getRole());
    }

    /* =====================================================
                          UPLOAD
       ===================================================== */

    public FileResponse uploadFile(UUID folderId, MultipartFile multipartFile, String email)
            throws IOException {

        User owner = getUser(email);

        Folder folder = folderRepo.findById(folderId)
                .orElseThrow(() -> new RuntimeException("Folder not found"));

        String storedName = storageService.store(multipartFile);

        File file = new File();
        file.setName(multipartFile.getOriginalFilename());
        file.setStoredName(storedName);
        file.setStoragePath(storageService.getStoragePath());
        file.setContentType(multipartFile.getContentType());
        file.setSize(multipartFile.getSize());
        file.setOwner(owner);
        file.setFolder(folder);
        file.setDeleted(false);

        File saved = fileRepo.save(file);

        FilePermission perm = new FilePermission();
        perm.setFile(saved);
        perm.setUser(owner);
        perm.setRole(PermissionRole.OWNER.name());
        perm.setStarred(false);
        perm.setDeleted(false);

        permissionRepo.save(perm);

        return map(saved, perm);
    }

    /* =====================================================
                        LIST FILES
       ===================================================== */

    public Page<FileResponse> listFilesInFolder(
            UUID folderId, String email, int page, int size) {

        User user = getUser(email);

        Folder folder = folderRepo.findById(folderId)
                .orElseThrow(() -> new RuntimeException("Folder not found"));

        return fileRepo.findByFolderAndDeletedFalse(
                folder,
                PageRequest.of(page, size, Sort.by("createdAt").descending())
        ).map(f -> {
            FilePermission p =
                    permissionRepo.findByFileAndUser(f, user).orElse(null);
            return map(f, p);
        });
    }

    /* =====================================================
                     SHARED WITH ME
       ===================================================== */

    public List<FileResponse> getSharedFiles(String email) {

        User user = getUser(email);

        return permissionRepo.findByUser(user).stream()
                .filter(p -> !p.getRole().equals(PermissionRole.OWNER.name()))
                .filter(p -> !p.isDeleted())
                .map(p -> map(p.getFile(), p))
                .collect(Collectors.toList());
    }

    /* =====================================================
                      DELETE → TRASH
       ===================================================== */

    public void deleteFile(UUID fileId, String email) {

        User user = getUser(email);
        File file = getFile(fileId);

        FilePermission perm = getPermission(file, user);

        if (!roleOf(perm).canDelete())
            throw new RuntimeException("Not allowed");

        file.setDeleted(true);
        file.setDeletedAt(LocalDateTime.now());
        fileRepo.save(file);
    }

    /* =====================================================
                         RESTORE
       ===================================================== */

    public void restoreFile(UUID fileId, String email) {

        User user = getUser(email);
        File file = getFile(fileId);

        FilePermission perm = getPermission(file, user);

        if (!roleOf(perm).canDelete())
            throw new RuntimeException("Not allowed");

        file.setDeleted(false);
        file.setDeletedAt(null);
        fileRepo.save(file);
    }

    /* =====================================================
                      DELETE FOREVER
       ===================================================== */

    public void deleteForever(UUID fileId, String email) {

        User user = getUser(email);
        File file = getFile(fileId);

        FilePermission perm = getPermission(file, user);

        if (roleOf(perm) == PermissionRole.OWNER) {
            storageService.delete(file.getStoredName());
            permissionRepo.deleteByFile(file);
            fileRepo.delete(file);
        } else {
            permissionRepo.delete(perm);
        }
    }

    /* =====================================================
                    REMOVE FROM SHARED
       ===================================================== */

    public void removeSharedFile(UUID fileId, String email) {

        User user = getUser(email);
        File file = getFile(fileId);

        FilePermission perm = permissionRepo.findByFileAndUser(file, user)
                .orElseThrow(() -> new RuntimeException("Not shared with you"));

        if (perm.getRole().equals(PermissionRole.OWNER.name()))
            throw new RuntimeException("Owner cannot remove own file");

        permissionRepo.delete(perm);
    }

    /* =====================================================
                          RENAME
       ===================================================== */

    public FileResponse renameFile(UUID fileId, String newName, String email) {

        if (newName == null || newName.trim().isEmpty())
            throw new RuntimeException("Invalid name");

        User user = getUser(email);
        File file = getFile(fileId);

        FilePermission perm = getPermission(file, user);

        if (!roleOf(perm).canEdit())
            throw new RuntimeException("Not allowed");

        file.setName(newName.trim());
        return map(fileRepo.save(file), perm);
    }

    /* =====================================================
                           MOVE
       ===================================================== */

    public void moveFile(UUID fileId, UUID targetFolderId, String email) {

        User user = getUser(email);
        File file = getFile(fileId);

        FilePermission perm = getPermission(file, user);

        if (!roleOf(perm).canEdit())
            throw new RuntimeException("Not allowed");

        Folder target = folderRepo.findById(targetFolderId)
                .orElseThrow(() -> new RuntimeException("Target folder not found"));

        file.setFolder(target);
        fileRepo.save(file);
    }

    /* =====================================================
                           SEARCH
       ===================================================== */

    public List<FileResponse> searchFiles(UUID folderId, String q, String email) {

        User user = getUser(email);

        Folder folder = folderRepo.findById(folderId)
                .orElseThrow(() -> new RuntimeException("Folder not found"));

        return fileRepo.findByFolderAndNameContainingIgnoreCase(folder, q)
                .stream()
                .filter(f -> !f.isDeleted())
                .map(f -> {
                    FilePermission p =
                            permissionRepo.findByFileAndUser(f, user).orElse(null);
                    return map(f, p);
                })
                .collect(Collectors.toList());
    }

    /* =====================================================
                            TRASH
       ===================================================== */

    public List<FileResponse> getTrash(String email) {

        User user = getUser(email);

        return fileRepo.findByOwnerAndDeletedTrue(user)
                .stream()
                .map(f -> map(
                        f,
                        permissionRepo.findByFileAndUser(f, user).orElse(null)
                ))
                .collect(Collectors.toList());
    }

    /* =====================================================
                        STAR / UNSTAR
       ===================================================== */

    public void toggleStar(UUID fileId, String email) {

        User user = getUser(email);
        File file = getFile(fileId);

        FilePermission perm = getPermission(file, user);
        perm.setStarred(!perm.isStarred());

        permissionRepo.save(perm);
    }

    public List<FileResponse> getStarredFiles(String email) {

        User user = getUser(email);

        return permissionRepo.findByUser(user).stream()
                .filter(FilePermission::isStarred)
                .filter(p -> !p.getFile().isDeleted())
                .map(p -> map(p.getFile(), p))
                .collect(Collectors.toList());
    }

    /* =====================================================
                      STORAGE USAGE ✅ FIXED
       ===================================================== */

    public StorageUsageResponse getStorageUsage(String email) {

        long usedBytes = fileRepo.getUsedStorageByEmail(email);

        long totalBytes = 10L * 1024 * 1024 * 1024; // 10 GB

        return new StorageUsageResponse(usedBytes, totalBytes);
    }

    /* =========Drive files===========*/
    public List<FileResponse> getMyDriveFiles(String email) {

        User user = getUser(email);

        return fileRepo.findAllUserFiles(email)
                .stream()
                .map(f -> {
                    FilePermission p =
                            permissionRepo.findByFileAndUser(f, user).orElse(null);
                    return map(f, p);
                })
                .collect(Collectors.toList());
    }


    public Page<FileResponse> getMyDriveFiles(
            String email,
            int page,
            int size
    ) {
        User user = getUser(email);

        return fileRepo.findMyDriveFiles(
                email,
                PageRequest.of(page, size, Sort.by("createdAt").descending())
        ).map(f -> {
            FilePermission p =
                    permissionRepo.findByFileAndUser(f, user).orElse(null);
            return map(f, p);
        });
    }
    /*==========SearchMyDrive ==========*/
    public List<FileResponse> searchMyDrive(String email, String q) {

        User user = getUser(email);

        return fileRepo.searchMyDrive(email, q)
                .stream()
                .map(f -> {
                    FilePermission p =
                            permissionRepo.findByFileAndUser(f, user).orElse(null);
                    return map(f, p);
                })
                .collect(Collectors.toList());
    }



    /* =====================================================
                              DTO
       ===================================================== */

    private FileResponse map(File f, FilePermission p) {
        return new FileResponse(
                f.getId(),
                f.getName(),
                f.getSize(),
                f.getContentType(),
                f.getCreatedAt(),
                f.getDeletedAt(),
                p != null && p.isStarred()
        );
    }
}
