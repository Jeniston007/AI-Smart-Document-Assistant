package com.aismartdoc.backend.repository;

import com.aismartdoc.backend.model.Document;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface DocumentRepository extends JpaRepository<Document, Long> {
    List<Document> findByUserId(Long userId);

    Optional<Document> findByTitle(String title);

    List<Document> findByStatus(com.aismartdoc.backend.model.ProcessingStatus status);

    @Query("SELECT d FROM Document d WHERE d.user.id = ?1 AND (LOWER(d.title) LIKE LOWER(CONCAT('%', ?2, '%')) OR LOWER(d.content) LIKE LOWER(CONCAT('%', ?2, '%')))")
    List<Document> findDocumentsByKeywordContaining(Long userId, String keyword);
}
