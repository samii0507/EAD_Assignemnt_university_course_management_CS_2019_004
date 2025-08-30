package com.ucms.ucms.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.ForeignKey;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "results",
       uniqueConstraints = @UniqueConstraint(name = "uk_results_enrollment", columnNames = "enrollment_id"))
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Result {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // One-to-one with Enrollment; unique per student-course
    @OneToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "enrollment_id", nullable = false,
        foreignKey = @ForeignKey(name = "fk_result_enrollment"))
    private Enrollment enrollment;

    @Column(name = "marks")
private Integer marks;      // e.g., 78.5
    @Column(length = 5)
    private String grade;      // e.g., A, B+, etc.
}
