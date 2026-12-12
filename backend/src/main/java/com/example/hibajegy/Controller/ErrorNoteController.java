package com.example.hibajegy.Controller;

import com.example.hibajegy.DTO.CreateErrorNoteRequest;
import com.example.hibajegy.Entity.ErrorNote;
import com.example.hibajegy.Service.ErrorNoteService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "*")
public class ErrorNoteController {

    ErrorNoteService errorNoteService;

    public ErrorNoteController(ErrorNoteService errorNoteService) {
        this.errorNoteService = errorNoteService;
    }

    @GetMapping("/api/hibajegyek")
    public List<ErrorNote> getErrorNotes() {

        return this.errorNoteService.getErrorNotes();

    }

    @PostMapping("/api/hibajegyek")
    public ErrorNote createErrorNote(@Valid @RequestBody CreateErrorNoteRequest createErrorNoteRequest) {

        return this.errorNoteService.createErrorNote(createErrorNoteRequest);

    }

    @PatchMapping("/api/hibajegyek/{id}/allapot")
    public ErrorNote updateErrorNoteById(@PathVariable Integer id) {

        return this.errorNoteService.updateErrorNoteById(id);

    }
}
