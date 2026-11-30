import express from "express";
import cors from "cors";
import productsRoute from "./src/routes/products.routes.js";
import authRoute from "./src/routes/auth.routes.js";
import bodyParser from "body-parser";

//Crea un servidor web con express y realiza su configuración en el archivo index.js.
const app = express();

//Configura el middleware global de body-parser para interpretar los body en formato JSON de las peticiones.
//app.use(express.json());
app.use(bodyParser.json())

//Configura CORS para habilitar las peticiones de origen cruzado, así las aplicaciones Frontend de la empresa pueden consultar al servicio sin problemas.
const corsOptions = {
  origin: [
    "http://localhost:5173",
    "https://frontend-beige-one-41.vercel.app",
  ],
  methods: ["GET", "PATCH", "POST", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credencial: true,
};

app.use(cors(corsOptions));

app.get("/", (req, res, next) => {
  res.status(200).send("bienvenida con express");
});

app.use("/auth", authRoute);
app.use("/api/products", productsRoute);

//Establece un middleware que maneje las rutas desconocidas, devolviendo el estado 404 y un mensaje.
app.use((req, res, next) => {
  res.status(404).json({
    error: "Error 404",
    message: `el recurso ${req.url} no existe`,
  });
});

const port = 3000;

app.listen(port, () => {
  console.log("servidor en el 3000");
});
