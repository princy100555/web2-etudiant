import type { Request, Response } from "express";
import { EtudiantService } from "../services/EtudiantService.js";

/**
 * Traduit les requetes HTTP en appels au service et renvoie les reponses.
 * Ne contient aucune logique metier.
 */
export class EtudiantController {
  constructor(private readonly service: EtudiantService) {}

  obtenirTous = (_requete: Request, reponse: Response): void => {
    reponse.status(200).json(this.service.listerTous());
  };

  obtenirParId = (requete: Request, reponse: Response): void => {
    const id = Number(requete.params.id);
    const etudiant = this.service.trouverParId(id);

    if (!etudiant) {
      reponse.status(404).end();
      return;
    }
    reponse.status(200).json(etudiant);
  };

  creer = (requete: Request, reponse: Response): void => {
    const { nom, prenom } = requete.body;
    const nouvel = this.service.creer({ nom, prenom });
    reponse.status(201).json(nouvel);
  };

  mettreAJourComplet = (requete: Request, reponse: Response): void => {
    const id = Number(requete.params.id);
    const { nom, prenom } = requete.body;
    const etudiant = this.service.mettreAJourComplet(id, { nom, prenom });

    if (!etudiant) {
      reponse.status(404).end();
      return;
    }
    reponse.status(200).json(etudiant);
  };

  mettreAJourPartiel = (requete: Request, reponse: Response): void => {
    const id = Number(requete.params.id);
    const etudiant = this.service.mettreAJourPartiel(id, requete.body);

    if (!etudiant) {
      reponse.status(404).end();
      return;
    }
    reponse.status(200).json(etudiant);
  };

  supprimer = (requete: Request, reponse: Response): void => {
    const id = Number(requete.params.id);
    const aEteSupprime = this.service.supprimer(id);

    if (!aEteSupprime) {
      reponse.status(404).end();
      return;
    }
    reponse.status(204).end();
  };
}
