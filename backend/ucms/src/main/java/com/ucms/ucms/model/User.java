package com.ucms.ucms.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.*;

@Entity
@Table(name = "users",
       uniqueConstraints = @UniqueConstraint(name = "uk_users_email", columnNames = "email"))
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class User {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Email @NotBlank
    @Column(nullable = false, length = 120)
    private String email;

    @NotBlank
    @Column(nullable = false, length = 80)
    private String username;

    @NotBlank
    @Column(nullable = false, length = 255)
    private String password; // will store BCrypt hash later

    @Column(name = "admin_privilege", nullable = false)
    private boolean adminPrivilege = false; // true/1 => show admin dashboard
}
