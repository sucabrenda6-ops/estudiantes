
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

    // CREATE: Registrar estudiante
    @PostMapping
    public ResponseEntity<Estudiante> registrar(
            @RequestBody Estudiante estudiante) {

        estudiante.setId(null);

        Estudiante guardado = repository.save(estudiante);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(guardado);
    }

    // READ: Listar todos los estudiantes
    @GetMapping
    public List<Estudiante> listar() {
        return repository.findAll();
    }

    // READ: Buscar estudiante por ID
    @GetMapping("/{id}")
    public ResponseEntity<Estudiante> buscarPorId(
            @PathVariable Long id) {

        return repository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // UPDATE: Actualizar estudiante
    @PutMapping("/{id}")
    public ResponseEntity<Estudiante> actualizar(
            @PathVariable Long id,
            @RequestBody Estudiante datos) {

        return repository.findById(id)
                .map(estudiante -> {

                    estudiante.setNombres(datos.getNombres());
                    estudiante.setApellidos(datos.getApellidos());
                    estudiante.setDni(datos.getDni());
                    estudiante.setCorreo(datos.getCorreo());

                    return ResponseEntity.ok(
                            repository.save(estudiante)
                    );
                })
                .orElse(ResponseEntity.notFound().build());
    }

    // DELETE: Eliminar estudiante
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
