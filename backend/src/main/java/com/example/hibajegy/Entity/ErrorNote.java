package com.example.hibajegy.Entity;

import jakarta.persistence.*;

@Entity
public class ErrorNote {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private String location;
    private String description;

    @ManyToOne
    private Category category;

    @ManyToOne
    private State state;

    public ErrorNote(Integer id, String location, String description, Category category, State state) {
        this.id = id;
        this.location = location;
        this.description = description;
        this.category = category;
        this.state = state;
    }

    public ErrorNote() {
    }

    public ErrorNote(String location, String description, Category category, State state) {
        this.location = location;
        this.description = description;
        this.category = category;
        this.state = state;
    }

    public ErrorNote(String location, String description, Category category) { //Used in the POST method during data transfer from the controller to the service
        this.location = location;
        this.description = description;
        this.category = category;
    }

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Category getCategory() {
        return category;
    }

    public void setCategory(Category category) {
        this.category = category;
    }

    public State getState() {
        return state;
    }

    public void setState(State state) {
        this.state = state;
    }

}
