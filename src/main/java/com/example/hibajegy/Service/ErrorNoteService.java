package com.example.hibajegy.Service;

import com.example.hibajegy.Entity.Category;
import com.example.hibajegy.Entity.ErrorNote;
import com.example.hibajegy.Entity.State;
import com.example.hibajegy.Repository.ErrorNoteRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class ErrorNoteService {

    ErrorNoteRepository errorNoteRepository;

    public ErrorNoteService(ErrorNoteRepository errorNoteRepository) {
        this.errorNoteRepository = errorNoteRepository;
    }

    public List<ErrorNote> getErrorNotes() {

        return this.errorNoteRepository.findAll();

    }

    public ErrorNote createErrorNote(ErrorNote errorNote) {

        if (errorNote == null) {
            throw new IllegalArgumentException("ErrorNote must not be null");
        }
        if (!(errorNote.getLocation() instanceof String location)) {
            throw new IllegalArgumentException("Location must be a String");
        }
        if (!(errorNote.getDescription() instanceof String description)) {
            throw new IllegalArgumentException("Description must be a String");
        }
        if (!(errorNote.getCategory() instanceof Category category)) { // replace Category with your actual type
            throw new IllegalArgumentException("Category has an invalid type");
        }

        return this.errorNoteRepository.save(new ErrorNote(location, description, category, new State("ÚJ")));

    }

    public ErrorNote updateErrorNoteById(Integer id) {

        ErrorNote errorNote = this.errorNoteRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "ErrorNote not found with id: " + id)); //Handling non-existing id exception

        if (errorNote.getState().getName().equals("ÚJ")) {

            errorNote.setState(new State("FOLYAMATBAN"));

        } else if (errorNote.getState().getName().equals("FOLYAMATBAN")) {

            errorNote.setState(new State("MEGOLDVA"));

        } else if (errorNote.getState().getName().equals("MEGOLDVA")) {

            System.out.println("Selected ErrorNote(id:" + id + ") is already in final state");

        } else {

            throw new RuntimeException();

        }

        return this.errorNoteRepository.save(errorNote);

    }
}
