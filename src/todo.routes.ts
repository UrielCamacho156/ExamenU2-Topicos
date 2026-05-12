import {Router} from "express"
import { agregarProducto, listaProductos} from "./todo.controller"
import { todo } from "node:test";

const todoRouter = Router ()
                                        //URL                                               METODO
todoRouter.post("/", agregarProducto);       //http://localhost:5000/task/                       POST
todoRouter.get("/",listaProductos);
export default todoRouter