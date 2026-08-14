import { Etudiant, type EtudiantDonnees } from "../models/Etudiant.js";

/**
 * Depot en memoire pour les etudiants.
 * Peut etre remplace plus tard par un depot relie a une vraie base de donnees,
 * tant qu'il respecte la meme interface.
 */
export class EtudiantRepository {
  private etudiants: Etudiant[] = [];
  private identifiantCourant = 1;

  obtenirTous(): Etudiant[] {
    return this.etudiants;
  }

  obtenirParId(id: number): Etudiant | undefined {
    return this.etudiants.find((e) => e.id === id);
  }

  creer(donnees: EtudiantDonnees): Etudiant {
    const nouvel = new Etudiant(this.identifiantCourant++, donnees.nom, donnees.prenom);
    this.etudiants.push(nouvel);
    return nouvel;
  }

  mettreAJourComplet(id: number, donnees: EtudiantDonnees): Etudiant | undefined {
    const etudiant = this.obtenirParId(id);
    if (!etudiant) return undefined;

    etudiant.nom = donnees.nom;
    etudiant.prenom = donnees.prenom;
    return etudiant;
  }

  mettreAJourPartiel(id: number, donnees: Partial<EtudiantDonnees>): Etudiant | undefined {
    const etudiant = this.obtenirParId(id);
    if (!etudiant) return undefined;

    if (donnees.nom !== undefined) etudiant.nom = donnees.nom;
    if (donnees.prenom !== undefined) etudiant.prenom = donnees.prenom;
    return etudiant;
  }

  supprimer(id: number): boolean {
    const tailleInitiale = this.etudiants.length;
    this.etudiants = this.etudiants.filter((e) => e.id !== id);
    return this.etudiants.length < tailleInitiale;
  }
}
