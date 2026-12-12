package com.example.hibajegy.ServiceTests;

import com.example.hibajegy.DTO.CreateErrorNoteRequest;
import com.example.hibajegy.Entity.Category;
import com.example.hibajegy.Entity.ErrorNote;
import com.example.hibajegy.Repository.ErrorNoteRepository;
import com.example.hibajegy.Service.ErrorNoteService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.web.server.ResponseStatusException;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
class ErrorNoteServiceTests {

    @Autowired
    private ErrorNoteService service;

    @Autowired
    private ErrorNoteRepository repository;

    @BeforeEach
    void torles() {
        repository.deleteAll();
    }

    // 1. Sikeres létrehozás UJ állapottal (08-as terem, 10-es gép monitorhiba)
    @Test
    void ujHibajegyLetrehozasa_08TeremMonitor() {
        CreateErrorNoteRequest keres = new CreateErrorNoteRequest(
                "08-as terem, 10-es gép",
                "Nem működik a monitor, bekapcsoláskor fekete a képe.",
                new Category("HARDVER")
        );

        ErrorNote eredmeny = service.createErrorNote(keres);

        assertNotNull(eredmeny.getId());
        assertEquals("08-as terem, 10-es gép", eredmeny.getLocation());
        assertEquals("UJ", eredmeny.getState().getName());
        assertEquals(1, repository.count());
    }

    // 2. Hibás adat (túl rövid leírás) -> kivétel és nem mentődik el
    @Test
    void hibasAdat_tulRovidLeiras_nemMentEl() {
        CreateErrorNoteRequest keres = new CreateErrorNoteRequest(
                "08-as terem, 10-es gép",
                "   Rövid   ",
                new Category("HARDVER")
        );

        assertThrows(IllegalArgumentException.class, () -> service.createErrorNote(keres));
        assertEquals(0, repository.count());
    }

    // 3. Szabályos állapotváltás: UJ -> FOLYAMATBAN -> MEGOLDVA
    @Test
    void szabalyosAllapotValtas_ujFolyamatbanMegoldva() {
        ErrorNote jegy = service.createErrorNote(new CreateErrorNoteRequest(
                "12-es terem, 4-es gép",
                "A gép bekapcsol, de a böngésző azonnal bezárul.",
                new Category("SZOFTVER")
        ));

        ErrorNote folyamatban = service.updateErrorNoteById(jegy.getId());
        assertEquals("FOLYAMATBAN", folyamatban.getState().getName());

        ErrorNote megoldva = service.updateErrorNoteById(jegy.getId());
        assertEquals("MEGOLDVA", megoldva.getState().getName());
    }

    // 4. Nem létező ID -> 404-es hiba, adatbázis változatlan
    @Test
    void nemLetezoId_404HibatDob() {
        ResponseStatusException hiba = assertThrows(
                ResponseStatusException.class,
                () -> service.updateErrorNoteById(999)
        );

        assertEquals(404, hiba.getStatusCode().value());
        assertEquals(0, repository.count());
    }

    // 5. Véletlenszerű („random”) iskolai hibák tesztelése
    @Test
    void randomHibak_letrehozasEsLeptetes() {
        ErrorNote h1 = service.createErrorNote(new CreateErrorNoteRequest(
                "204-es terem, tanári gép",
                "A Wi-Fi kapcsolat ötpercenként megszakad a gépen.",
                new Category("HÁLÓZAT")
        ));
        ErrorNote h2 = service.createErrorNote(new CreateErrorNoteRequest(
                "03-as terem, 7-es gép",
                "A billentyűzeten több gomb beragadt és nem működik.",
                new Category("HARDVER")
        ));

        assertEquals("UJ", h1.getState().getName());
        assertEquals("UJ", h2.getState().getName());
        assertEquals(2, repository.count());

        ErrorNote frissitett = service.updateErrorNoteById(h1.getId());
        assertEquals("FOLYAMATBAN", frissitett.getState().getName());
    }
}