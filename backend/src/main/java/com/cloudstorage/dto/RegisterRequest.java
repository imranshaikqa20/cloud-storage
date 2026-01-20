package com.cloudstorage.dto;

import jakarta.validation.constraints.*;

public record RegisterRequest(
        @Email String email,
        @NotBlank String password,
        @NotBlank String name
) {}
