package com.cloudstorage.service;

import com.cloudstorage.dto.CreateFolderRequest;
import com.cloudstorage.dto.FolderResponse;
import com.cloudstorage.dto.FolderTreeResponse;
import com.cloudstorage.model.Folder;
import com.cloudstorage.model.User;
import com.cloudstorage.repository.FileRepository;
import com.cloudstorage.repository.FolderRepository;
import com.cloudstorage.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.UUID;

@Service
public class FolderService {

    private final FolderRepository folderRepo;
    private final UserRepository userRepo;

    @Autowired
    private FileRepository fileRepository;

    public FolderService(FolderRepository folderRepo, UserRepository userRepo) {
        this.folderRepo = folderRepo;
        this.userRepo = userRepo;
    }

    /* ==========================================================
                        CREATE
       ========================================================== */

    public FolderResponse createFolder(CreateFolderRequest request, String userEmail) {

        User owner = userRepo.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Folder folder = new Folder();
        folder.setName(request.name().trim());
        folder.setOwner(owner);
        folder.setDeleted(false);
        folder.setCreatedAt(LocalDateTime.now());

        if (request.parentId() != null) {
            Folder parent = getOwnedFolder(request.parentId(), userEmail);
            folder.setParent(parent);
        }

        return mapToResponse(folderRepo.save(folder));
    }

    /* ==========================================================
                        ROOT + TREE
       ========================================================== */

    public List<FolderResponse> getRootFolders(String userEmail) {
        User owner = userRepo.findByEmail(userEmail).orElseThrow();
        return folderRepo.findByOwnerAndParentAndDeletedFalse(owner, null)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    public List<FolderTreeResponse> getFolderTree(String userEmail) {
        User owner = userRepo.findByEmail(userEmail).orElseThrow();

        return folderRepo.findByOwnerAndParentAndDeletedFalse(owner, null)
                .stream()
                .map(folder -> buildTree(folder, owner))
                .toList();
    }

    private FolderTreeResponse buildTree(Folder folder, User owner) {

        List<Folder> children =
                folderRepo.findByOwnerAndParentAndDeletedFalse(owner, folder);

        return new FolderTreeResponse(
                folder.getId(),
                folder.getName(),
                folder.getCreatedAt(),
                children.stream()
                        .map(child -> buildTree(child, owner))
                        .toList()
        );
    }

    /* ==========================================================
                        BREADCRUMBS  ✅ NEW
       ========================================================== */

    public List<FolderResponse> getBreadcrumbPath(UUID folderId, String userEmail) {

        Folder current = getOwnedFolder(folderId, userEmail);

        List<Folder> path = new ArrayList<>();

        while (current != null) {
            path.add(current);
            current = current.getParent();
        }

        Collections.reverse(path);

        return path.stream()
                .map(this::mapToResponse)
                .toList();
    }

    /* ==========================================================
                        RENAME
       ========================================================== */

    public FolderResponse renameFolder(UUID folderId, String newName, String userEmail) {

        if (newName == null || newName.trim().isEmpty())
            throw new RuntimeException("Folder name cannot be empty");

        Folder folder = getOwnedFolder(folderId, userEmail);
        String clean = newName.trim();

        boolean exists = folderRepo.existsByNameAndParentAndOwnerAndDeletedFalse(
                clean,
                folder.getParent(),
                folder.getOwner()
        );

        if (exists)
            throw new RuntimeException("A folder with this name already exists");

        folder.setName(clean);
        return mapToResponse(folderRepo.save(folder));
    }

    /* ==========================================================
                     SOFT DELETE (TRASH)
       ========================================================== */

    @Transactional
    public void deleteFolder(UUID folderId, String userEmail) {
        Folder folder = getOwnedFolder(folderId, userEmail);
        softDeleteRecursive(folder);
    }

    private void softDeleteRecursive(Folder folder) {

        folder.setDeleted(true);
        folder.setDeletedAt(LocalDateTime.now());

        List<Folder> children =
                folderRepo.findByOwnerAndParent(folder.getOwner(), folder);

        for (Folder child : children) {
            softDeleteRecursive(child);
        }

        folderRepo.save(folder);
    }

    /* ==========================================================
                         RESTORE
       ========================================================== */

    @Transactional
    public void restoreFolder(UUID folderId, String userEmail) {
        Folder folder = getOwnedFolder(folderId, userEmail);
        restoreRecursive(folder);
    }

    private void restoreRecursive(Folder folder) {

        folder.setDeleted(false);
        folder.setDeletedAt(null);

        List<Folder> children =
                folderRepo.findByOwnerAndParent(folder.getOwner(), folder);

        for (Folder child : children) {
            restoreRecursive(child);
        }

        folderRepo.save(folder);
    }

    /* ==========================================================
                         DELETE FOREVER
       ========================================================== */

    @Transactional
    public void deleteFolderForever(UUID folderId, String userEmail) {

        Folder folder = getOwnedFolder(folderId, userEmail);
        deleteForeverRecursive(folder);
    }

    private void deleteForeverRecursive(Folder folder) {

        // 🔥 Delete files in this folder first
        fileRepository.deleteByFolder(folder);

        // 🔁 Delete child folders recursively
        List<Folder> children =
                folderRepo.findByOwnerAndParent(folder.getOwner(), folder);

        for (Folder child : children) {
            deleteForeverRecursive(child);
        }

        // 🔥 Now delete the folder
        folderRepo.delete(folder);
    }

    /* ==========================================================
                         TRASH
       ========================================================== */

    public List<FolderResponse> getTrash(String userEmail) {

        User owner = userRepo.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return folderRepo.findByOwnerAndDeletedTrue(owner)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    /* ==========================================================
                         SECURITY
       ========================================================== */

    private Folder getOwnedFolder(UUID folderId, String userEmail) {

        User owner = userRepo.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Folder folder = folderRepo.findById(folderId)
                .orElseThrow(() -> new RuntimeException("Folder not found"));

        if (!folder.getOwner().getId().equals(owner.getId()))
            throw new RuntimeException("Access denied");

        return folder;
    }

    /*========drag and drop folder ======*/
    @Transactional
    public void moveFolder(UUID folderId, UUID newParentId, String email) {
        Folder folder = getOwnedFolder(folderId, email);
        Folder newParent = newParentId == null
                ? null
                : getOwnedFolder(newParentId, email);

        // 🚫 Prevent circular nesting
        Folder temp = newParent;
        while (temp != null) {
            if (temp.getId().equals(folderId)) {
                throw new RuntimeException("Cannot move folder into itself");
            }
            temp = temp.getParent();
        }

        folder.setParent(newParent);
        folderRepo.save(folder);
    }


    /* ==========================================================
                         DTO MAPPER
       ========================================================== */

    private FolderResponse mapToResponse(Folder folder) {
        return new FolderResponse(
                folder.getId(),
                folder.getName(),
                folder.getParent() != null ? folder.getParent().getId() : null,
                folder.getCreatedAt()
        );
    }
}
