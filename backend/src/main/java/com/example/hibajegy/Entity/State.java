package com.example.hibajegy.Entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;

import java.util.List;

@Entity
public class State {

    @Id
    private String name;

    @OneToMany(mappedBy = "state")
    @JsonIgnore
    List<ErrorNote> errorNotes;

    public State(String name) {
        this.name = name;
    }

    public State() {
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
