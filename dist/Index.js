import express from "express";
import path from "node:path";
import expressEjsLayouts from "express-ejs-layouts";
import { Routes } from "./routes/Routes.js";
class Index {
    static startServer() {
        const app = express();
        const port = process.env.PORT || 3000;
        const sourceDirectory = path.resolve(process.cwd(), "src");
        app.set("view engine", "ejs");
        app.set("views", path.join(sourceDirectory, "views"));
        app.use(express.static(path.join(sourceDirectory, "public")));
        app.use(expressEjsLayouts);
        app.set("layout", "layouts/app");
        app.use(Routes.initializeRoutes());
        app.listen(port, () => {
            console.log(`Servidor disponible en http://localhost:${port}`);
        });
    }
}
Index.startServer();
//# sourceMappingURL=Index.js.map