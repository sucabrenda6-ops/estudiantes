
package com.universidad.estudiantes.controller;

import com.universidad.estudiantes.entity.Estudiante;
import com.universidad.estudiantes.repository.EstudianteRepository;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/estudiantes")
@CrossOrigin(origins = "*")
public class EstudianteController {

    private final EstudianteRepository repository;

    public EstudianteController(EstudianteRepository repository) {
        this.repository = repository;
    }

    // REGISTRAR ESTUDIANTE
    @PostMapping
    public ResponseEntity<Estudiante> registrar(
            @RequestBody Estudiante estudiante) {

        estudiante.setId(null);

        Estudiante guardado = repository.save(estudiante);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(guardado);
    }

    // LISTAR ESTUDIANTES
    @GetMapping
    public List<Estudiante> listar() {
        return repository.findAll();
    }

    // BUSCAR ESTUDIANTE POR ID
    @GetMapping("/{id}")
    public ResponseEntity<Estudiante> buscarPorId(
            @PathVariable Long id) {

        return repository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // ACTUALIZAR ESTUDIANTE
    @PutMapping("/{id}")
    public ResponseEntity<Estudiante> actualizar(
            @PathVariable Long id,
            @RequestBody Estudiante datos) {

        return repository.findById(id)
                .map(estudiante -> {

                    estudiante.setNombres(datos.getNombres());
                    estudiante.setApellidos(datos.getApellidos());
                    estudiante.setCorreo(datos.getCorreo());
                    estudiante.setCarrera(datos.getCarrera());

                    // Conservar el DNI existente si el formulario no lo envía.
                    if (datos.getDni() != null &&
                        !datos.getDni().isBlank()) {
                        estudiante.setDni(datos.getDni());
                    }

                    Estudiante actualizado =
                            repository.save(estudiante);

                    return ResponseEntity.ok(actualizado);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    // ELIMINAR ESTUDIANTE
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(
            @PathVariable Long id) {

        if (!repository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        repository.deleteById(id);

        return ResponseEntity.noContent().build();
    }
}
