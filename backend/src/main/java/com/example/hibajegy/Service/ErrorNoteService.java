package com.example.hibajegy.Service;

import com.example.hibajegy.DTO.CreateErrorNoteRequest;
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

    public ErrorNote createErrorNote(CreateErrorNoteRequest createErrorNoteRequest) {

        Integer trimmedDescriptionLength = createErrorNoteRequest.description().trim().length();

        if (trimmedDescriptionLength < 10 || trimmedDescriptionLength > 200) {

            throw new IllegalArgumentException("Description must be between 10-200 characters");

        }

        return this.errorNoteRepository.save(new ErrorNote(
                createErrorNoteRequest.location(),
                createErrorNoteRequest.description(),
                createErrorNoteRequest.category(),
                new State("UJ"))
        );

    }

    public ErrorNote updateErrorNoteById(Integer id) {

        ErrorNote errorNote = this.errorNoteRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "ErrorNote not found with id: " + id)); //Handling non-existing id exception

        if (errorNote.getState().getName().equals("UJ")) {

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
