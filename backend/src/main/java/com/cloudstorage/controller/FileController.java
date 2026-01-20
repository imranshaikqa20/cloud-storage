package com.cloudstorage.controller;

import com.cloudstorage.dto.FileResponse;
import com.cloudstorage.dto.RenameFileRequest;
import com.cloudstorage.dto.ShareUserRequest;
import com.cloudstorage.dto.StorageUsageResponse;
import com.cloudstorage.model.File;
import com.cloudstorage.model.ShareLink;
import com.cloudstorage.service.FileService;
import com.cloudstorage.service.FileStorageService;
import com.cloudstorage.service.PermissionService;
import com.cloudstorage.service.ShareLinkService;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Path;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/files")
@CrossOrigin(origins = "http://localhost:5173")
public class FileController {

    private final FileService fileService;
    private final FileStorageService storageService;
    private final PermissionService permissionService;
    private final ShareLinkService shareLinkService;

    public FileController(
            FileService fileService,
            FileStorageService storageService,
            PermissionService permissionService,
            ShareLinkService shareLinkService
    ) {
        this.fileService = fileService;
        this.storageService = storageService;
        this.permissionService = permissionService;
        this.shareLinkService = shareLinkService;
    }

    /* ================= UPLOAD ================= */

    @PostMapping(value = "/upload/{folderId}", consumes = "multipart/form-data")
    public ResponseEntity<FileResponse> uploadFile(
            @PathVariable UUID folderId,
            @RequestPart("file") MultipartFile file,
            Authentication auth
    ) throws IOException {

        if (file.isEmpty()) {
            return ResponseEntity.badRequest().build();
        }

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(fileService.uploadFile(folderId, file, auth.getName()));
    }

    /* ================= LIST FILES ================= */

    @GetMapping("/folder/{folderId}")
    public Page<FileResponse> listFilesInFolder(
            @PathVariable UUID folderId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            Authentication auth
    ) {
        return fileService.listFilesInFolder(folderId, auth.getName(), page, size);
    }

    /* ================= SHARED WITH ME ================= */

    @GetMapping("/shared")
    public List<FileResponse> shared(Authentication auth) {
        return fileService.getSharedFiles(auth.getName());
    }

    /* ================= DOWNLOAD ================= */

    @GetMapping("/download/{fileId}")
    public ResponseEntity<Resource> download(
            @PathVariable UUID fileId,
            Authentication auth
    ) throws Exception {

        permissionService.check(fileId, auth.getName(), "VIEW");

        File file = fileService.getFile(fileId);
        Path path = storageService.load(file.getStoredName());
        Resource resource = new UrlResource(path.toUri());

        return ResponseEntity.ok()
                .header(
                        HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=\"" + file.getName() + "\""
                )
                .header(HttpHeaders.CONTENT_TYPE, file.getContentType())
                .body(resource);
    }

    /* ================= DELETE → TRASH ================= */

    @DeleteMapping("/{fileId}")
    public ResponseEntity<?> delete(
            @PathVariable UUID fileId,
            Authentication auth
    ) {
        permissionService.check(fileId, auth.getName(), "DELETE");
        fileService.deleteFile(fileId, auth.getName());
        return ResponseEntity.ok("Moved to trash");
    }

    /* ================= RESTORE ================= */

    @PutMapping("/restore/{fileId}")
    public ResponseEntity<?> restore(
            @PathVariable UUID fileId,
            Authentication auth
    ) {
        permissionService.check(fileId, auth.getName(), "DELETE");
        fileService.restoreFile(fileId, auth.getName());
        return ResponseEntity.ok("Restored");
    }

    /* ================= DELETE FOREVER ================= */

    @DeleteMapping("/delete-forever/{fileId}")
    public ResponseEntity<?> deleteForever(
            @PathVariable UUID fileId,
            Authentication auth
    ) {
        permissionService.check(fileId, auth.getName(), "DELETE");
        fileService.deleteForever(fileId, auth.getName());
        return ResponseEntity.ok("Deleted permanently");
    }

    /* ================= RENAME ================= */

    @PutMapping("/rename/{fileId}")
    public FileResponse rename(
            @PathVariable UUID fileId,
            @RequestBody RenameFileRequest req,
            Authentication auth
    ) {
        permissionService.check(fileId, auth.getName(), "EDIT");
        return fileService.renameFile(fileId, req.getName(), auth.getName());
    }

    /* ================= MOVE ================= */

    @PutMapping("/{fileId}/move")
    public ResponseEntity<?> move(
            @PathVariable UUID fileId,
            @RequestParam UUID targetFolderId,
            Authentication auth
    ) {
        permissionService.check(fileId, auth.getName(), "EDIT");
        fileService.moveFile(fileId, targetFolderId, auth.getName());
        return ResponseEntity.ok("Moved");
    }

    /* ================= SEARCH ================= */

    @GetMapping("/search")
    public List<FileResponse> search(
            @RequestParam UUID folderId,
            @RequestParam String q,
            Authentication auth
    ) {
        return fileService.searchFiles(folderId, q, auth.getName());
    }

    /* ================= TRASH ================= */

    @GetMapping("/trash")
    public List<FileResponse> trash(Authentication auth) {
        return fileService.getTrash(auth.getName());
    }

    /* ================= SHARE LINK ================= */

    @PostMapping("/share/{fileId}")
    public String createShareLink(
            @PathVariable UUID fileId,
            @RequestParam String permission,
            Authentication auth
    ) {
        permissionService.check(fileId, auth.getName(), "OWNER");
        return shareLinkService.createLink(
                fileId,
                permission,
                LocalDateTime.now().plusDays(1)
        );
    }

    @GetMapping("/public/{token}")
    public ResponseEntity<Resource> accessViaLink(@PathVariable String token)
            throws Exception {

        ShareLink link = shareLinkService.validate(token);
        File file = fileService.getFile(link.getFileId());

        Path path = storageService.load(file.getStoredName());
        Resource resource = new UrlResource(path.toUri());

        return ResponseEntity.ok()
                .header(
                        HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=\"" + file.getName() + "\""
                )
                .body(resource);
    }

    /* ================= SHARE WITH USER ================= */

    @PostMapping("/{fileId}/share-user")
    public void shareWithUser(
            @PathVariable UUID fileId,
            @RequestBody ShareUserRequest req,
            Authentication auth
    ) {
        permissionService.check(fileId, auth.getName(), "OWNER");
        permissionService.shareWithUser(
                fileId,
                req.getEmail(),
                req.getRole()
        );
    }

    /* ================= REMOVE FROM SHARED ================= */

    @PutMapping("/remove-shared/{fileId}")
    public ResponseEntity<?> removeShared(
            @PathVariable UUID fileId,
            Authentication auth
    ) {
        fileService.removeSharedFile(fileId, auth.getName());
        return ResponseEntity.ok("Removed from your drive");
    }

    /* ================= ⭐ STAR / UNSTAR ================= */

    @PutMapping("/{fileId}/star")
    public ResponseEntity<?> toggleStar(
            @PathVariable UUID fileId,
            Authentication auth
    ) {
        fileService.toggleStar(fileId, auth.getName());
        return ResponseEntity.ok("Star toggled");
    }

    /* ================= ⭐ STARRED FILES ================= */

    @GetMapping("/starred")
    public List<FileResponse> starred(Authentication auth) {
        return fileService.getStarredFiles(auth.getName());
    }

    @GetMapping("/preview/{fileId}")
    public ResponseEntity<Resource> previewFile(
            @PathVariable UUID fileId,
            Authentication auth
    ) throws Exception {

        permissionService.check(fileId, auth.getName(), "VIEW");

        File file = fileService.getFile(fileId);
        Path path = storageService.load(file.getStoredName());
        Resource resource = new UrlResource(path.toUri());

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_TYPE, file.getContentType())
                .header(HttpHeaders.CONTENT_DISPOSITION, "inline")
                .body(resource);
    }


    /* ================= STORAGE USAGE ================= */
    @GetMapping("/storage/usage")
    public StorageUsageResponse getStorageUsage(
            @AuthenticationPrincipal UserDetails user
    ) {
        return fileService.getStorageUsage(user.getUsername());
    }

    /*=========Drive files ========*/
    @GetMapping("/my-drive")
    public Page<FileResponse> myDrive(
            @AuthenticationPrincipal UserDetails user,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size
    ) {
        return fileService.getMyDriveFiles(
                user.getUsername(),
                page,
                size
        );
    }
    /*======SearchMYDrive=========*/
    @GetMapping("/search/my-drive")
    public List<FileResponse> searchMyDrive(
            @AuthenticationPrincipal UserDetails user,
            @RequestParam String q
    ) {
        return fileService.searchMyDrive(user.getUsername(), q);
    }





}
