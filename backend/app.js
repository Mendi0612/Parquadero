import express from "express";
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

app.use("/api/auth", authRouter);
app.use("/api/user",userRouter );
app.use("/api", cursosRouter);;
app.use("/api/insignia", insigniaRouter);
app.use("/api", progresoRouter);
app.use("/api",usuari_insigniaRuter)

export default app;
