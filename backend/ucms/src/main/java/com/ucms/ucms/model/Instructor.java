package com.ucms.ucms.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.*;

@Entity
@Table(name = "instructors",
       uniqueConstraints = @UniqueConstraint(name = "uk_instructors_email", columnNames = "email"))
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Instructor {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Column(nullable = false, length = 120)
    private String name;

    @Email @NotBlank
    @Column(nullable = false, length = 120)
    private String email;

    @Column(length = 20)
    private String phone;
}
