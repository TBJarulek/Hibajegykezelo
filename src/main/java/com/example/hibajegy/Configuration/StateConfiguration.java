package com.example.hibajegy.Configuration;

import com.example.hibajegy.Entity.State;
import com.example.hibajegy.Repository.StateRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class StateConfiguration {

    @Bean
    CommandLineRunner initDatabase(StateRepository stateRepository) {

        return args -> {

            if (stateRepository.count() == 0) {

                stateRepository.save(new State("ÚJ"));
                stateRepository.save(new State("FOLYAMATBAN"));
                stateRepository.save(new State("MEGOLDVA"));

            }

        };

    }

}
