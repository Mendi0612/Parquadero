import express from "express";
import path from "path"; 
import cors from "cors"
import authRouter from "./routes/auth.routes.js";
import userRouter from "./routes/usuario.routes.js"
import cursosRouter from "./routes/curso.routes.js";
import insigniaRouter from "./routes/insignia.routes.js"
import progresoRouter from "./routes/progreso.routes.js"
import usuari_insigniaRuter from"./routes/usuario_insignia.routes.js"

const app = express();

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());
app.use("/insignias", express.static(path.join(process.cwd(), "insignias")));

app.use("/api/auth", authRouter);
app.use("/api",userRouter );
app.use("/api", cursosRouter);
app.use("/api", insigniaRouter);
app.use("/api", progresoRouter);
app.use("/api",usuari_insigniaRuter);

export default app;
