package org.example.etudiantapi;

import org.example.etudiantapi.Model.Etudiant;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/etudiants")
public class EtudiantController {

    private final List<Etudiant> etudiants = new ArrayList<>();
    private Long currentId = 1L;

    @GetMapping
    public List<Etudiant> getAll() {
        return etudiants;
    }

    @GetMapping("/{id}")
    public ResponseEntity<Etudiant> getById(@PathVariable Long id) {
        return etudiants.stream()
                .filter(e -> e.getId().equals(id))
                .findFirst()
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Etudiant> create(@RequestBody Etudiant nouveau) {
        nouveau.setId(currentId++);
        etudiants.add(nouveau);
        return ResponseEntity.status(HttpStatus.CREATED).body(nouveau);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Etudiant> updateComplete(@PathVariable Long id, @RequestBody Etudiant maj) {
        for (Etudiant e : etudiants) {
            if (e.getId().equals(id)) {
                e.setNom(maj.getNom());
                e.setPrenom(maj.getPrenom());
                return ResponseEntity.ok(e);
            }
        }
        return ResponseEntity.notFound().build();
    }

    @PatchMapping("/{id}")
    public ResponseEntity<Etudiant> updatePartial(@PathVariable Long id, @RequestBody Etudiant maj) {
        for (Etudiant e : etudiants) {
            if (e.getId().equals(id)) {
                if (maj.getNom() != null) e.setNom(maj.getNom());
                if (maj.getPrenom() != null) e.setPrenom(maj.getPrenom());
                return ResponseEntity.ok(e);
            }
        }
        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        boolean removed = etudiants.removeIf(e -> e.getId().equals(id));
        if (removed) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
}