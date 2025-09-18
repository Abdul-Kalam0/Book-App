import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
import bookRoutes from "./routes/book.js";

//Book
app.use("/api/books", bookRoutes);

export default app;
