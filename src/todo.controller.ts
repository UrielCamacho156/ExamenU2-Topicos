import{Request, Response} from "express"
import toDoModel from "./ToDo.model";

export async function agregarProducto(req:Request, res:Response){
    const {descripcion} = req.body;
    const {precio} = req.body;
    const nuevaTarea = await toDoModel.create({
        descripcion: descripcion,
        precio: precio
    })
    res.status(201).json(nuevaTarea);
}
 export async function listaProductos(req:Request, res:Response){
    const tareas = await toDoModel.find();
    res.json(tareas);
}