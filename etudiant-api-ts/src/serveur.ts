import { creerApplication } from "./application.js";

const PORT = process.env.PORT ?? 3000;
const application = creerApplication();

application.listen(PORT, () => {
  console.log(`Serveur demarre sur le port ${PORT}`);
});
