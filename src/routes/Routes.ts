import { Router } from "express";
import { HomeController } from "../controllers/HomeController.js";

export class Routes {
  public static initializeRoutes(): Router {
    const router = Router();

    router.get("/", HomeController.index);
    router.get("/about", HomeController.about);
    router.get("/contact", HomeController.contact);

    return router;
  }
}

