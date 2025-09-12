package com.ecommerce.multivendor.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;
import lombok.experimental.FieldDefaults;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "Review")
@FieldDefaults(level = AccessLevel.PRIVATE)
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode
public class Review {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    Long id;
    @Column(nullable = false)
    String reviewText;
    @Column(nullable = false)
    double rating;
    @ElementCollection
    List<String> productImages;
    @JsonIgnore
    @ManyToOne
    @JoinColumn(name = "productId",nullable = false)
    Product product;
    @ManyToOne
    @JoinColumn(name = "userId",nullable = false)
    User user;
    @Column(nullable = false)
    LocalDateTime createdAt  = LocalDateTime.now();
}
