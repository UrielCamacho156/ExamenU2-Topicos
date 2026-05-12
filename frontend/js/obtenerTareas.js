const tablaHTML = document.getElementById("tabla");
//limpiar la tabla
tablaHTML.innerHTML=""

const URL_BACKEND = "http://localhost:5000/task"

var listaTareas = []

const obtenerTareas = ()=>{
    fetch(URL_BACKEND)//PETICION GET CUANDO SOLO MANDAS LA URL
    .then(res=>res.json()).then((datos)=>{
        listaTareas = datos;
        if(!listaTareas||listaTareas.length==0){
        tablaHTML.innerHTML = "<h1>Ingresa las tareas, datos no encontrados aun</h1>"
        return
    }

    tablaHTML.innerHTML="";
    listaTareas.forEach((todo)=>{
        tablaHTML.innerHTML+=
        `<tr>
            <td>${todo.descripcion}</td>
            <td>${todo.precio}</td>
            <td>
                
            </td>
        </tr>`
        });
    })    
}
obtenerTareas();


