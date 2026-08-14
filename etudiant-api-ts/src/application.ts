import express, { type Express } from "express";
import { routesEtudiant } from "./routes/etudiant.routes.js";

export function creerApplication(): Express {
  const application = express();

  application.use(express.json());
  application.use("/etudiants", routesEtudiant);

  return application;
}
