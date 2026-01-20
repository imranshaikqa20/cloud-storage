package com.cloudstorage.service;

import com.cloudstorage.model.ShareLink;
import com.cloudstorage.model.SharePermission;
import com.cloudstorage.repository.ShareLinkRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
public class ShareLinkService {

    private final ShareLinkRepository shareLinkRepository;

    public ShareLinkService(ShareLinkRepository shareLinkRepository) {
        this.shareLinkRepository = shareLinkRepository;
    }

    // 🔗 Create secure share link
    public String createLink(UUID fileId, String permission, LocalDateTime expiresAt) {

        ShareLink link = new ShareLink();
        link.setFileId(fileId);
        link.setToken(UUID.randomUUID().toString().replace("-", ""));
        link.setExpiresAt(expiresAt);

        // ✅ Convert String → Enum safely
        link.setPermission(SharePermission.valueOf(permission));

        shareLinkRepository.save(link);

        return "http://localhost:8080/api/files/public/" + link.getToken();
    }

    // 🔍 Validate incoming public token
    public ShareLink validate(String token) {

        ShareLink link = shareLinkRepository.findByToken(token)
                .orElseThrow(() -> new RuntimeException("Invalid share link"));

        if (link.getExpiresAt().isBefore(LocalDateTime.now())) {
            throw new RuntimeException("Share link expired");
        }

        return link;
    }
}
