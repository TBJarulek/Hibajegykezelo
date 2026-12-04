package com.example.hibajegy.Entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;

import java.util.List;

@Entity
public class Category {

    @Id
    private String name;

    @OneToMany(mappedBy = "category")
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
