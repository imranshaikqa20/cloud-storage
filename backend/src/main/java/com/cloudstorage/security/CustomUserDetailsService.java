package com.cloudstorage.security;

import com.cloudstorage.model.User;
import com.cloudstorage.repository.UserRepository;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CustomUserDetailsService implements UserDetailsService {

    private final UserRepository repo;

    public CustomUserDetailsService(UserRepository repo) {
        this.repo = repo;
    }

    @Override
    public UserDetails loadUserByUsername(String email)
            throws UsernameNotFoundException {

        User user = repo.findByEmail(email.trim())
                .orElseThrow(() ->
                        new UsernameNotFoundException("User not found: " + email));

        /*
         🔐 CRITICAL PART
         Spring Security will return 403 if:
         - enabled = false
         - no authorities
         - account locked / expired
        */

        return new org.springframework.security.core.userdetails.User(
                user.getEmail(),              // username
                user.getPassword(),           // encoded password
                user.isEnabled(),             // 🔥 MUST BE TRUE
                true,                          // accountNonExpired
                true,                          // credentialsNonExpired
                true,                          // accountNonLocked
                List.of(
                        new SimpleGrantedAuthority(
                                "ROLE_" + user.getRole().name()
                        )
                )
        );
    }
}
