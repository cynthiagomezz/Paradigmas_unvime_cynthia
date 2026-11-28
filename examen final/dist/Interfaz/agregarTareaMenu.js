import { preguntar } from "./entrada.js";
import { Tarea } from "../Dominio/Tarea.js";
import { validarTitulo, validarDescripcion } from "../Dominio/validaciones.js";
import { validarVencimiento } from "../Dominio/validarFechas.js";
import { crearFecha } from "../Dominio/fechas.js";
import { agregarTarea } from "../Dominio/gestorTareas.js";
import { guardarDatosJson } from "../Infraestructura/archivos.js";
//AGREGAR TAREA INTERACCION CON EL USUARIO
export const agregarTareaMenu = async (tareas) => {
    const fechaActual = new Date();
    let titulo = await preguntar("Ingrese un titulo: ");
    while (!validarTitulo(titulo)) {
        console.log("El titulo debe tener al menos 5 caracteres y maximo 100");
        titulo = await preguntar("Titulo: \n");
    }
    let descripcion = await preguntar("Ingrese una descripcion: ");
    while (!validarDescripcion(descripcion)) {
        console.log("La descripciondebe tener maximo 500 caracteres\n");
        descripcion = await preguntar("Descripcion: ");
    }
    let Ingresarvencimiento = await preguntar("Ingrese una fecha de vencimiento: ");
    let vencimiento = null;
    if (!validarVencimiento(Ingresarvencimiento, fechaActual)) {
        while (!validarVencimiento(Ingresarvencimiento, fechaActual) && Ingresarvencimiento.trim() !== "") {
            Ingresarvencimiento = await preguntar("Ingrese una fecha valida o enter para continuar: \n");
        }
        if (Ingresarvencimiento.trim() !== "") {
            vencimiento = crearFecha(Ingresarvencimiento);
        }
    }
    else if (validarVencimiento(Ingresarvencimiento, fechaActual) && Ingresarvencimiento.trim() !== "") {
        vencimiento = crearFecha(Ingresarvencimiento);
    }
    const nuevaTarea = new Tarea(tareas, titulo, descripcion, vencimiento);
    tareas = agregarTarea(tareas, nuevaTarea);
    console.log("¡TAREA AGREGADA CON EXITO!\n");
    const guardado = await guardarDatosJson(tareas);
    if (guardado) {
        console.log("¡Datos guardados con exito!");
    }
    else {
        console.log("La tarea se agrego, pero no se pudo guardar");
    }
    return tareas;
};
//# sourceMappingURL=agregarTareaMenu.js.map