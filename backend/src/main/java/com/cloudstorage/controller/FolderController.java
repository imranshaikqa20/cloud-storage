package com.cloudstorage.controller;

import com.cloudstorage.dto.CreateFolderRequest;
import com.cloudstorage.dto.FolderResponse;
import com.cloudstorage.dto.FolderTreeResponse;
import com.cloudstorage.dto.RenameFolderRequest;
import com.cloudstorage.service.FolderService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/folders")
@CrossOrigin(origins = "http://localhost:5173")
public class FolderController {

    private final FolderService folderService;

    public FolderController(FolderService folderService) {
        this.folderService = folderService;
    }

    /* ======================================================
                       CREATE FOLDER
       ====================================================== */

    @PostMapping
    public ResponseEntity<FolderResponse> create(
            @RequestBody CreateFolderRequest request,
            Authentication authentication
    ) {
        return ResponseEntity.ok(
                folderService.createFolder(request, authentication.getName())
        );
    }

    /* ======================================================
                       FOLDER TREE (ACTIVE ONLY)
       ====================================================== */

    @GetMapping("/root")
    public List<FolderTreeResponse> tree(Authentication auth) {
        return folderService.getFolderTree(auth.getName());
    }

    /* ======================================================
                       BREADCRUMBS  ✅ NEW
       ====================================================== */

    @GetMapping("/{folderId}/breadcrumb")
    public ResponseEntity<List<FolderResponse>> breadcrumb(
            @PathVariable UUID folderId,
            Authentication auth
    ) {
        return ResponseEntity.ok(
                folderService.getBreadcrumbPath(folderId, auth.getName())
        );
    }

    /* ======================================================
                       RENAME FOLDER
       ====================================================== */

    @PutMapping("/rename/{folderId}")
    public ResponseEntity<FolderResponse> rename(
            @PathVariable UUID folderId,
            @RequestBody RenameFolderRequest request,
            Authentication authentication
    ) {
        return ResponseEntity.ok(
                folderService.renameFolder(
                        folderId,
                        request.name(),
                        authentication.getName()
                )
        );
    }

    /* ======================================================
                       DELETE → MOVE TO TRASH
       ====================================================== */

    @DeleteMapping("/{folderId}")
    public ResponseEntity<?> delete(
            @PathVariable UUID folderId,
            Authentication authentication
    ) {
        folderService.deleteFolder(folderId, authentication.getName());
        return ResponseEntity.ok("Folder moved to trash");
    }

    /* ======================================================
                       TRASH (DELETED FOLDERS)
       ====================================================== */

    @GetMapping("/trash")
    public ResponseEntity<List<FolderResponse>> getTrash(Authentication auth) {
        return ResponseEntity.ok(
                folderService.getTrash(auth.getName())
        );
    }

    /* ======================================================
                       RESTORE FROM TRASH
       ====================================================== */

    @PutMapping("/restore/{folderId}")
    public ResponseEntity<?> restore(
            @PathVariable UUID folderId,
            Authentication auth
    ) {
        folderService.restoreFolder(folderId, auth.getName());
        return ResponseEntity.ok("Folder restored");
    }

    /* ======================================================
                       DELETE FOREVER
       ====================================================== */

    @DeleteMapping("/delete-forever/{folderId}")
    public ResponseEntity<?> deleteForever(
            @PathVariable UUID folderId,
            Authentication auth
    ) {
        folderService.deleteFolderForever(folderId, auth.getName());
        return ResponseEntity.ok("Folder permanently deleted");
    }

    /*======  drag and drop folder ==========*/
    @PutMapping("/move/{folderId}")
    public ResponseEntity<?> moveFolder(
            @PathVariable UUID folderId,
            @RequestBody Map<String, UUID> body,
            Authentication auth
    ) {
        folderService.moveFolder(folderId, body.get("parentId"), auth.getName());
        return ResponseEntity.ok().build();
    }

}
