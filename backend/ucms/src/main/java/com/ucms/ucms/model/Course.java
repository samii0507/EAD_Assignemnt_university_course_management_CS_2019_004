package com.ucms.ucms.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import lombok.*;

@Entity
@Table(name = "courses",
       uniqueConstraints = @UniqueConstraint(name = "uk_courses_code", columnNames = "code"))
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Course {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Column(nullable = false, length = 20)
    private String code; // e.g., CS101

    @NotBlank
    @Column(nullable = false, length = 160)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    private Integer credits;

    // One instructor can teach many courses
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "instructor_id",
        foreignKey = @ForeignKey(name = "fk_course_instructor"))
    private Instructor instructor;
}
