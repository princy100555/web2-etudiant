import { Etudiant, type EtudiantDonnees } from "../models/Etudiant.js";
import { EtudiantRepository } from "../repositories/EtudiantRepository.js";

/**
 * Contient la logique metier liee aux etudiants.
 * Le controleur ne parle qu'au service, jamais directement au depot.
 */
export class EtudiantService {
  constructor(private readonly depot: EtudiantRepository) {}

  listerTous(): Etudiant[] {
    return this.depot.obtenirTous();
  }

  trouverParId(id: number): Etudiant | undefined {
    return this.depot.obtenirParId(id);
  }

  creer(donnees: EtudiantDonnees): Etudiant {
    return this.depot.creer(donnees);
  }

  mettreAJourComplet(id: number, donnees: EtudiantDonnees): Etudiant | undefined {
    return this.depot.mettreAJourComplet(id, donnees);
  }

  mettreAJourPartiel(id: number, donnees: Partial<EtudiantDonnees>): Etudiant | undefined {
    return this.depot.mettreAJourPartiel(id, donnees);
  }

  supprimer(id: number): boolean {
    return this.depot.supprimer(id);
  }
}
