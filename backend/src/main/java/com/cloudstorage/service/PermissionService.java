package com.cloudstorage.service;

import com.cloudstorage.model.File;
import com.cloudstorage.model.FilePermission;
import com.cloudstorage.model.PermissionRole;
import com.cloudstorage.model.User;
import com.cloudstorage.repository.FilePermissionRepository;
import com.cloudstorage.repository.FileRepository;
import com.cloudstorage.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.UUID;

@Service
public class PermissionService {

    private final FilePermissionRepository permissionRepository;
    private final UserRepository userRepository;
    private final FileRepository fileRepository;

    public PermissionService(FilePermissionRepository permissionRepository,
                             UserRepository userRepository,
                             FileRepository fileRepository) {
        this.permissionRepository = permissionRepository;
        this.userRepository = userRepository;
        this.fileRepository = fileRepository;
    }

    /* =====================================================
       🔐 Permission check
       ===================================================== */
    public void check(UUID fileId, String email, String action) {

        PermissionRole role = permissionRepository
                .findByFile_IdAndUser_Email(fileId, email)
                .map(p -> PermissionRole.valueOf(p.getRole()))
                .orElseThrow(() ->
                        new ResponseStatusException(HttpStatus.FORBIDDEN, "No permission")
                );

        switch (action) {
            case "VIEW" -> {
                if (!role.canView()) deny();
            }
            case "EDIT" -> {
                if (!role.canEdit()) deny();
            }
            case "DELETE" -> {
                if (!role.canDelete()) deny();
            }
            case "OWNER" -> {
                if (role != PermissionRole.OWNER) deny();
            }
        }
    }

    /* =====================================================
       👥 Share file with user
       ===================================================== */
    public void shareWithUser(UUID fileId, String email, String role) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found")
                );

        File file = fileRepository.findById(fileId)
                .orElseThrow(() ->
                        new ResponseStatusException(HttpStatus.NOT_FOUND, "File not found")
                );

        // remove old permission if exists
        permissionRepository.deleteByFile_IdAndUser_Email(fileId, email);

        FilePermission p = new FilePermission();
        p.setFile(file);
        p.setUser(user);
        p.setRole(role);   // VIEW or EDIT

        permissionRepository.save(p);
    }

    private void deny() {
        throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Permission denied");
    }
}
