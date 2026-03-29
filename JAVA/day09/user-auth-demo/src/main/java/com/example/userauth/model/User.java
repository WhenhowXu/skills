package com.example.userauth.model;

import lombok.Data;
import lombok.Builder;

@Data
@Builder
public class User {
    private String username;
    private String password;
    private String email;
    private String fullName;
}