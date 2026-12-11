package com.example.hibajegy.Repository;

import com.example.hibajegy.Entity.Category;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CategoryRepository extends JpaRepository<Category, String> {
}
