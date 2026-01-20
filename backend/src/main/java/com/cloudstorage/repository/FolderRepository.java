package com.cloudstorage.repository;

import com.cloudstorage.model.Folder;
import com.cloudstorage.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface FolderRepository extends JpaRepository<Folder, UUID> {

    // Active folders (not deleted)
    List<Folder> findByOwnerAndParentAndDeletedFalse(User owner, Folder parent);

    // Trash folders
    List<Folder> findByOwnerAndDeletedTrue(User owner);

    // Used for recursive delete / restore (ignore deleted flag)
    List<Folder> findByOwnerAndParent(User owner, Folder parent);

    // Prevent duplicate names in same parent (ignore deleted)
    boolean existsByNameAndParentAndOwnerAndDeletedFalse(
            String name,
            Folder parent,
            User owner
    );
}
