package com.example.hibajegy.Configuration;

import com.example.hibajegy.Entity.Category;
import com.example.hibajegy.Repository.CategoryRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class CategoryConfiguration {

    @Bean
    CommandLineRunner initCategories(CategoryRepository categoryRepository) {

        return args -> {

            if (categoryRepository.count() == 0) {

                categoryRepository.save(new Category("HARDVER"));
                categoryRepository.save(new Category("SZOFTVER"));
                categoryRepository.save(new Category("HÁLÓZAT"));

            }

        };

    }

}
