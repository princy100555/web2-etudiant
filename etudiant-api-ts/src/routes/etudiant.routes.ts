import { Router } from "express";
import { EtudiantController } from "../controllers/EtudiantController.js";
import { EtudiantService } from "../services/EtudiantService.js";
import { EtudiantRepository } from "../repositories/EtudiantRepository.js";

const depot = new EtudiantRepository();
const service = new EtudiantService(depot);
const controleur = new EtudiantController(service);

export const routesEtudiant = Router();

routesEtudiant.get("/", controleur.obtenirTous);
routesEtudiant.get("/:id", controleur.obtenirParId);
routesEtudiant.post("/", controleur.creer);
routesEtudiant.put("/:id", controleur.mettreAJourComplet);
routesEtudiant.patch("/:id", controleur.mettreAJourPartiel);
routesEtudiant.delete("/:id", controleur.supprimer);
