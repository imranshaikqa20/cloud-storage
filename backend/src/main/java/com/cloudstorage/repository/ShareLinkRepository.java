package com.cloudstorage.repository;

import com.cloudstorage.model.ShareLink;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

public interface ShareLinkRepository extends JpaRepository<ShareLink, UUID> {

    // 🔍 Find link by public token
    Optional<ShareLink> findByToken(String token);

    // 🧹 Delete all links for a file (if file removed)
    void deleteByFileId(UUID fileId);
}
