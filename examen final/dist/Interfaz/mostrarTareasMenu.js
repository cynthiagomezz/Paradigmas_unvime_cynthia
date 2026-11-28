import { Tarea } from "../Dominio/Tarea.js";
import { preguntar } from "./entrada.js";
import { buscarPorId, reemplazarTarea, eliminarTarea, filtrarPorEstado, crearTareaEditada } from "../Dominio/gestorTareas.js";
import { guardarDatosJson } from "../Infraestructura/archivos.js";
import { ordenarAlfabeticamente, ordenarPorCreacion, ordenarPorDificultad, ordenarPorVencimiento } from "../Dominio/ordenarTareas.js";
import { editarTarea } from "./editarTareaMenu.js";
//Pre detalle id 
export const preDetalleId = async (tareas, coincidencias = tareas) => {
    console.log("[0] Volver");
    console.log("[1] Ver el detalle de una tarea");
    let opcion = await preguntar("¿Que desea hacer?: ");
    while (!Number.isInteger(Number(opcion)) || opcion.trim() === "" || Number(opcion) < 0 || Number(opcion) > 1) {
        console.log("Opcion invalida\n");
        opcion = await preguntar("¿Que desea hacer?: [1] Ver el detalle de una tarea o [0] para volver: ");
    }
    if (opcion === "0") {
        return tareas;
    }
    if (opcion === "1") {
        let opcId = Number(await preguntar("Ingrese el id de la tarea que desea ver: "));
        let encontrada = buscarPorId(coincidencias, Number(opcId));
        if (encontrada === undefined) {
            console.log("No se encontro una tarea con ese id");
            return await preDetalleId(tareas, coincidencias);
        }
        await verDetalleId(encontrada);
        console.log("[0] Volver");
        console.log("[1] Editar tarea");
        console.log("[2] Eliminar tarea");
        let opc = await preguntar("¿Que desea hacer?: ");
        while (opc.trim() === "" || !Number.isInteger(Number(opc)) || Number(opc) > 2 || Number(opc) < 0) {
            opc = await preguntar("Ingrese una opcion valida: ");
        }
        if (opc === "0") {
            return tareas;
        }
        if (opc === "1") {
            const tareaEditada = await editarTarea(encontrada);
            const nuevaLista = reemplazarTarea(tareas, tareaEditada);
            console.log("¡TAREA EDITADA CON EXITO!");
            const guardado = await guardarDatosJson(nuevaLista);
            if (guardado) {
                console.log("Los cambios fueron guardados correctamente");
            }
            else {
                console.log("Hubo un error al guardar los datos");
            }
            return nuevaLista;
        }
        if (opc === "2") {
            console.log("¿Esta seguro que desea eliminar esta tarea?");
            console.log("[1] Si,Eliminar tarea");
            console.log("[2] No, volver");
            let respuesta = await preguntar(": ");
            while (respuesta !== "1" && respuesta !== "2") {
                respuesta = await preguntar("Ingrese una opcion valida:");
            }
            if (respuesta === "2") {
                return tareas;
            }
            if (respuesta === "1") {
                let nuevaLista = eliminarTarea(tareas, encontrada);
                const guardado = await guardarDatosJson(nuevaLista);
                if (guardado) {
                    console.log("La tarea se ha eliminado con exito");
                }
                else {
                    console.log("La tarea se elimino pero los cambios no fueron guardados");
                }
                return nuevaLista;
            }
        }
    }
    return tareas;
};
//Mostrar id y titulo
export const mostrarIdyTitulo = (tareas) => {
    for (const tarea of tareas) {
        console.log(`${tarea.getId()}: ${tarea.getTitulo()}`);
    }
};
//MOSTRAR TAREA INTERACCION CON EL USUARIO
export const mostrarTareaMenu = async (tareas) => {
    if (tareas.length === 0) {
        console.log("AUN NO HAY TAREAS PARA MOSTRAR\n");
        console.log("==============================\n");
        console.log("AGREGUE TAREAS\n");
        return tareas;
    }
    console.log("===============\n");
    console.log("¿QUE TAREA DESEA VER?\n");
    console.log("[1] Ver Todas\n");
    console.log("[2] Ver Pendientes\n");
    console.log("[3] Ver En Proceso\n");
    console.log("[4] Terminadas\n");
    console.log("[5] Canceladas\n");
    let opcMenu = await preguntar("Ingrese una opcion\n");
    while (opcMenu.trim() === "" || !Number.isInteger(Number(opcMenu)) || Number(opcMenu) > 5 || Number(opcMenu) < 0) {
        console.log("Ingrese una opcion valida\n");
        opcMenu = await preguntar("Ingrese una opcion\n");
    }
    if (opcMenu === "0") {
        return tareas;
    }
    if (opcMenu === "1") {
        let respuesta = await preOrdernarTareas();
        if (respuesta === 1) {
            mostrarIdyTitulo(tareas);
        }
        if (respuesta === 2) {
            let ordenadasAlf = ordenarAlfabeticamente(tareas);
            mostrarIdyTitulo(ordenadasAlf);
        }
        if (respuesta === 3) {
            let ordenadasVenc = ordenarPorVencimiento(tareas);
            mostrarIdyTitulo(ordenadasVenc);
        }
        if (respuesta === 4) {
            let ordenadasCreacion = ordenarPorCreacion(tareas);
            mostrarIdyTitulo(ordenadasCreacion);
        }
        if (respuesta === 5) {
            let ordenadasDificultad = ordenarPorDificultad(tareas);
            mostrarIdyTitulo(ordenadasDificultad);
        }
        return await preDetalleId(tareas);
    }
    if (opcMenu === "2") {
        let pendientes = filtrarPorEstado(tareas, 1);
        if (pendientes.length === 0) {
            console.log("NO HAY TAREAS PENDIENTES");
            return tareas;
        }
        let respuesta = await preOrdernarTareas();
        if (respuesta === 1) {
            mostrarIdyTitulo(pendientes);
        }
        if (respuesta === 2) {
            let ordenadasAlf = ordenarAlfabeticamente(pendientes);
            mostrarIdyTitulo(ordenadasAlf);
        }
        if (respuesta === 3) {
            let ordenadasVenc = ordenarPorVencimiento(pendientes);
            mostrarIdyTitulo(ordenadasVenc);
        }
        if (respuesta === 4) {
            let ordenadasCreacion = ordenarPorCreacion(pendientes);
            mostrarIdyTitulo(ordenadasCreacion);
        }
        if (respuesta === 5) {
            let ordenadasDificultad = ordenarPorDificultad(pendientes);
            mostrarIdyTitulo(ordenadasDificultad);
        }
        return await preDetalleId(tareas, pendientes);
    }
    if (opcMenu === "3") {
        let enProceso = filtrarPorEstado(tareas, 2);
        if (enProceso.length === 0) {
            console.log("NO HAY TAREAS EN PROCESO");
            return tareas;
        }
        let respuesta = await preOrdernarTareas();
        if (respuesta === 1) {
            mostrarIdyTitulo(enProceso);
        }
        if (respuesta === 2) {
            let ordenadasAlf = ordenarAlfabeticamente(enProceso);
            mostrarIdyTitulo(ordenadasAlf);
        }
        if (respuesta === 3) {
            let ordenadasVenc = ordenarPorVencimiento(enProceso);
            mostrarIdyTitulo(ordenadasVenc);
        }
        if (respuesta === 4) {
            let ordenadasCreacion = ordenarPorCreacion(enProceso);
            mostrarIdyTitulo(ordenadasCreacion);
        }
        if (respuesta === 5) {
            let ordenadasDificultad = ordenarPorDificultad(enProceso);
            mostrarIdyTitulo(ordenadasDificultad);
        }
        return await preDetalleId(tareas, enProceso);
    }
    if (opcMenu === "4") {
        let terminadas = filtrarPorEstado(tareas, 3);
        if (terminadas.length === 0) {
            console.log("NO HAY TAREAS TERMINADAS");
            return tareas;
        }
        let respuesta = await preOrdernarTareas();
        if (respuesta === 1) {
            mostrarIdyTitulo(terminadas);
        }
        if (respuesta === 2) {
            let ordenadasAlf = ordenarAlfabeticamente(terminadas);
            mostrarIdyTitulo(ordenadasAlf);
        }
        if (respuesta === 3) {
            let ordenadasVenc = ordenarPorVencimiento(terminadas);
            mostrarIdyTitulo(ordenadasVenc);
        }
        if (respuesta === 4) {
            let ordenadasCreacion = ordenarPorCreacion(terminadas);
            mostrarIdyTitulo(ordenadasCreacion);
        }
        if (respuesta === 5) {
            let ordenadasDificultad = ordenarPorDificultad(terminadas);
            mostrarIdyTitulo(ordenadasDificultad);
        }
        return await preDetalleId(tareas, terminadas);
    }
    if (opcMenu === "5") {
        let canceladas = filtrarPorEstado(tareas, 4);
        if (canceladas.length === 0) {
            console.log("NO HAY TAREAS CANCELADAS");
            return tareas;
        }
        let respuesta = await preOrdernarTareas();
        if (respuesta === 1) {
            mostrarIdyTitulo(canceladas);
        }
        if (respuesta === 2) {
            let ordenadasAlf = ordenarAlfabeticamente(canceladas);
            mostrarIdyTitulo(ordenadasAlf);
        }
        if (respuesta === 3) {
            let ordenadasVenc = ordenarPorVencimiento(canceladas);
            mostrarIdyTitulo(ordenadasVenc);
        }
        if (respuesta === 4) {
            let ordenadasCreacion = ordenarPorCreacion(canceladas);
            mostrarIdyTitulo(ordenadasCreacion);
        }
        if (respuesta === 5) {
            let ordenadasDificultad = ordenarPorDificultad(canceladas);
            mostrarIdyTitulo(ordenadasDificultad);
        }
        return await preDetalleId(tareas, canceladas);
    }
    return tareas;
};
//VER DETALLE ID
export const verDetalleId = (encontrada) => {
    console.log("===============\n");
    console.log("DETALLE DE LA TAREA\n");
    console.log(`Id: ${encontrada.getId()}`);
    console.log(`Titulo: ${encontrada.getTitulo()}`);
    console.log(`Descripcion: ${encontrada.getDescripcion()}`);
    switch (encontrada.getEstado()) {
        case 1:
            console.log("Estado: Pendiente");
            break;
        case 2:
            console.log("Estado: En proceso");
            break;
        case 3:
            console.log("Estado: Terminada ");
            break;
        case 4:
            console.log("Estado: Cancelada");
            break;
    }
    switch (encontrada.getDificultad()) {
        case 1:
            console.log("Dificultad: Facil ★☆☆");
            break;
        case 2:
            console.log("Dificultad: Media ★★☆");
            break;
        case 3:
            console.log("Dificultad: Dificil ★★★");
            break;
    }
    console.log(`Fecha de creacion: ${encontrada.getCreacion().toLocaleDateString("es-AR")}`);
    console.log(`Ultima edicion: ${encontrada.getEdicion().toLocaleDateString("es-AR")}`);
    const vencimiento = encontrada.getVencimiento();
    if (vencimiento === null) {
        console.log("Vencimiento: Sin vencimiento");
    }
    else {
        console.log(`Vencimiento: ${vencimiento.toLocaleDateString("es-AR")}`);
    }
};
//ordenar tareas opciones
export const preOrdernarTareas = async () => {
    console.log("Como desea ordenar las tareas?");
    console.log("[1] Sin Ordenar");
    console.log("[2] Alfabeticamente");
    console.log("[3] Por vencimiento proximo");
    console.log("[4] Por fecha de creacion");
    console.log("[5] Por dificultad");
    let respuesta = Number(await preguntar("Ingrese una opcion: "));
    while ((respuesta > 5 || respuesta < 1) || !Number.isInteger(respuesta)) {
        respuesta = Number(await preguntar("Ingrese una opcion valida"));
    }
    return respuesta;
};
//# sourceMappingURL=mostrarTareasMenu.js.map