package com.cloudstorage.repository;

import com.cloudstorage.model.File;
import com.cloudstorage.model.Folder;
import com.cloudstorage.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;
import java.util.UUID;

@Repository
public interface FileRepository extends JpaRepository<File, UUID> {

    /* =====================================================
       📂 Files inside a folder (not deleted)
       ===================================================== */
    Page<File> findByFolderAndDeletedFalse(Folder folder, Pageable pageable);

    /* =====================================================
       👤 Files owned by a user
       ===================================================== */
    List<File> findByOwner(User owner);

    /* =====================================================
       🔍 Search inside a folder
       ===================================================== */
    List<File> findByFolderAndNameContainingIgnoreCase(
            Folder folder,
            String name
    );

    /* =====================================================
       🗑 Trash (soft deleted)
       ===================================================== */
    List<File> findByOwnerAndDeletedTrue(User owner);

    /* =====================================================
       🔐 Files shared with a user
       ===================================================== */
    @Query("""
        SELECT p.file FROM FilePermission p
        WHERE p.user.email = :email
          AND p.file.deleted = false
          AND p.file.owner.email <> :email
    """)
    List<File> findFilesSharedWithUser(@Param("email") String email);

    /* =====================================================
       🔐 Check access
       ===================================================== */
    @Query("""
        SELECT COUNT(p) > 0 FROM FilePermission p
        WHERE p.file.id = :fileId
          AND p.user.email = :email
    """)
    boolean hasAccess(@Param("fileId") UUID fileId,
                      @Param("email") String email);

    /* =====================================================
       🔐 Get user role
       ===================================================== */
    @Query("""
        SELECT p.role FROM FilePermission p
        WHERE p.file.id = :fileId
          AND p.user.email = :email
    """)
    String getUserRole(@Param("fileId") UUID fileId,
                       @Param("email") String email);

    /* =====================================================
       🧹 Delete all files in folder
       ===================================================== */
    void deleteByFolder(Folder folder);

    /* =====================================================
       📊 STORAGE USAGE (🔥 FIXED – DB LEVEL SUM)
       ===================================================== */

    /**
     * ✅ This is the MOST IMPORTANT method
     * - Works even if thousands of files exist
     * - Ignores deleted files
     * - Never returns null
     */
    @Query("""
    SELECT COALESCE(SUM(f.size), 0)
    FROM File f
    WHERE f.owner.email = :email
      AND f.deleted = false
""")
    long getUsedStorageByEmail(@Param("email") String email);


    /* =====================================================
       ⚠ OPTIONAL (keep only if used elsewhere)
       ===================================================== */
    List<File> findByOwnerAndDeletedFalse(User owner);


  /*======= Drive file list=======*/
    @Query("""
    SELECT f FROM File f
    WHERE f.owner.email = :email
      AND f.deleted = false
""")
    List<File> findAllUserFiles(@Param("email") String email);

    @Query("""
    SELECT f FROM File f
    WHERE f.owner.email = :email
      AND f.deleted = false
""")
    Page<File> findMyDriveFiles(
            @Param("email") String email,
            Pageable pageable
    );

    /*======= SearchMyDrive===========*/
    @Query("""
    SELECT f FROM File f
    WHERE f.owner.email = :email
      AND f.deleted = false
      AND LOWER(f.name) LIKE LOWER(CONCAT('%', :q, '%'))
""")
    List<File> searchMyDrive(
            @Param("email") String email,
            @Param("q") String q
    );



}
