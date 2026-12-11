package com.example.hibajegy.DTO;

import com.example.hibajegy.Entity.Category;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record CreateErrorNoteRequest(

        @NotBlank(message = "Location must not be blank")
        String location,

        @NotBlank(message = "Description must not be blank")
        @Size(min = 10, max = 200, message = "Description must be between 10-200 characters")//
        String description,

        @NotNull(message = "Category must be not null")
        @Valid
        Category category

) {}
