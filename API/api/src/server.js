import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import usersRoutes from "./routes/users.routes.js";
import annoncesRoutes from "./routes/annonces.route.js";
import categoryRoutes from "./routes/category.routes.js";
import companyRoutes from "./routes/company.route.js";
import reservationRoutes from "./routes/reservation.route.js";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./swagger.js";
const app = express();

// ---------------------------
// Middlewares globaux
// ---------------------------

//  Définir la liste blanche
const allowedOrigins = [
  "http://localhost:5173",
  "https://api.etnair.harrmos.com",
  "https://www.etnair.harrmos.com",
  "https://etnair.harrmos.com",
];

// 3. Configuration CORS avec fonction de vérification
const corsOptions = {
  origin: (origin, callback) => {
    // Permettre les requêtes sans origine
    if (!origin) return callback(null, true);

    // Vérifier si l'origine est dans la liste
    if (allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      // LOG IMPORTANT : Cela s'affichera dans ta console serveur si ça bloque
      console.log("Bloqué par CORS. Origine reçue :", origin);
      callback(new Error("Not allowed by CORS"));
    }
  },
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true,
};

// 4. Appliquer CORS (AVANT les routes et autres middlewares si possible)
app.use(cors(corsOptions));

// 5. Le reste de tes middlewares
app.set("trust proxy", 1);    // pour preciser que le serveur tourne deriere un proxy nginx dans mon cas
app.use(express.json());
app.use(cookieParser());

// ---------------------------
// Routes
// ---------------------------
app.use("/users", usersRoutes);
app.use("/annonces", annoncesRoutes);
app.use("/reservation", reservationRoutes);
app.use("/category", categoryRoutes);
app.use("/company", companyRoutes);
app.post("/auth/logout", (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: true,
    sameSite: "none",
    path: "/",
  });

  res.status(200).json({ message: "Déconnecté" });
});
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
// ---------------------------
// Lancement du serveur
// ---------------------------
const PORT = process.env.PORT || 3000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Serveur lancé sur http://localhost:${PORT}`);
});
