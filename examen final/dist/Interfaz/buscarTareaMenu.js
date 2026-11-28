import { preguntar } from "./entrada.js";
import { Tarea } from "../Dominio/Tarea.js";
import { buscarTarea } from "../Dominio/gestorTareas.js";
import { mostrarIdyTitulo, preDetalleId } from "./mostrarTareasMenu.js";
//Buscar Tarea
export const buscarTareaMenu = async (tareas) => {
    if (tareas.length === 0) {
        console.log("AUN NO HAY TAREAS AGREGADAS");
        return tareas;
    }
    let titulo = await preguntar("Ingrese el titulo de la tarea que desea buscar: ");
    while (titulo.trim() === "") {
        titulo = await preguntar("El titulo no puede estar vacio. Ingrese un titulo valido: ");
    }
    let coincidencias = buscarTarea(tareas, titulo);
    while (coincidencias.length === 0 || titulo.trim() === "") {
        console.log("NO HAY TITULOS QUE COINCIDAN");
        titulo = await preguntar("Ingrese el titulo de la tarea que desea ver o 0 para volver: ");
        if (titulo.trim() === "0") {
            return tareas;
        }
        coincidencias = buscarTarea(tareas, titulo);
    }
    mostrarIdyTitulo(coincidencias);
    const nuevaLista = await preDetalleId(tareas, coincidencias);
    return nuevaLista;
};
//# sourceMappingURL=buscarTareaMenu.js.map