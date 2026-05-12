import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import { error } from "node:console";
import todoRouter from "./todo.routes";

const app = express();

mongoose.connect("mongodb://localhost:27017/examen").then(()=>console.log("conectado")).catch((error)=>console.error(error))

app.use(express.json());
app.use(cors());
app.use("/task", todoRouter)

app.listen(5000,()=> console.log("http://localhost:5000"))
