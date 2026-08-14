export class Etudiant {
  constructor(
    public id: number,
    public nom: string,
    public prenom: string,
  ) {}
}

/**
 * Donnees partielles utilisees lors de la creation ou de la mise a jour
 * d'un etudiant (l'id est attribue par le depot, pas par le client).
 */
export interface EtudiantDonnees {
  nom: string;
  prenom: string;
}
