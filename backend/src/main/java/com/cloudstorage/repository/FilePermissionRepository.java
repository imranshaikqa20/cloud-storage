package com.cloudstorage.repository;

import com.cloudstorage.model.File;
import com.cloudstorage.model.FilePermission;
import com.cloudstorage.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface FilePermissionRepository extends JpaRepository<FilePermission, UUID> {

    /* =====================================================
                       FIND PERMISSION
       ===================================================== */

    Optional<FilePermission> findByFileAndUser(File file, User user);

    Optional<FilePermission> findByFile_IdAndUser_Email(UUID fileId, String email);

    /* =====================================================
                       DELETE PERMISSIONS
       ===================================================== */

    // Used when shared user removes file from "Shared with me"
    void deleteByFileAndUser(File file, User user);

    void deleteByFile_IdAndUser_Email(UUID fileId, String email);

    // Used when OWNER deletes file permanently
    void deleteByFile(File file);

    /* =====================================================
                       SHARED FILES
       ===================================================== */

    // All files shared to a user (including starred / deleted)
    List<FilePermission> findByUser(User user);

    // Files shared to user (excluding OWNER)
    List<FilePermission> findByUserAndRoleNot(User user, String role);

    // Shared files visible to user (not trashed)
    List<FilePermission> findByUserAndDeletedFalse(User user);

    // Shared files in Trash
    List<FilePermission> findByUserAndDeletedTrue(User user);

    /* =====================================================
                       ⭐ STARRED FILES
       ===================================================== */

    // Starred files for a user (My files + Shared)
    List<FilePermission> findByUserAndStarredTrue(User user);

    // Starred & not deleted
    List<FilePermission> findByUserAndStarredTrueAndDeletedFalse(User user);
}
