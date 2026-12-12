package com.example.hibajegy.Entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.validation.constraints.NotBlank;

import java.util.List;

@Entity
public class Category {

    @Id
    @NotBlank(message = "Category name must not be blank")
    private String name;

    @OneToMany(mappedBy = "category")
    @JsonIgnore
    private List<ErrorNote> errorNotes;

    public Category(String name) {
        this.name = name;
    }

    public Category() {
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public List<ErrorNote> getErrorNotes() {
        return errorNotes;
    }

    public void setErrorNotes(List<ErrorNote> errorNotes) {
        this.errorNotes = errorNotes;
    }
}
