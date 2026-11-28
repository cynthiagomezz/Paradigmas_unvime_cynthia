import { preguntar } from "./entrada.js";
import { preDetalleId } from "./mostrarTareasMenu.js";
import { consultarPrioridadAlta, consultarTareasRelacionadas, consultarTareasVencidas } from "../Dominio/consultas.js";
import { Tarea } from "../Dominio/Tarea.js";
//Consultas
export const mainConsultas = async (tareas) => {
    const fechaActual = new Date();
    console.log("Bienvenido a consultas");
    console.log("[0] Volver");
    console.log("[1] Consultar tareas con prioridad alta");
    console.log("[2] Consultar tareas relaciondas");
    console.log("[3] Consultar tareas vencidas");
    let respuesta = Number(await preguntar("¿Que desea hacer?: "));
    while (respuesta > 3 || respuesta < 0 || !Number.isInteger(respuesta)) {
        respuesta = Number(await preguntar("Ingrese una opcion correcta: "));
    }
    if (respuesta === 0) {
        return tareas;
    }
    else if (respuesta === 1) {
        const tareasPrioritarias = consultarPrioridadAlta(tareas, new Date());
        if (tareasPrioritarias.length === 0) {
            console.log("NO hay tareas prioritarias");
            return tareas;
        }
        else {
            tareasPrioritarias.forEach(tarea => {
                console.log(`[${tarea.getId()}] ${tarea.getTitulo()}`);
            });
            return await preDetalleId(tareas, tareasPrioritarias);
        }
    }
    else if (respuesta === 2) {
        const tareasRelacionadas = consultarTareasRelacionadas(tareas);
        if (tareasRelacionadas.length === 0) {
            console.log("==========================");
            console.log("NO HAY TAREAS RELACIONADAS");
            console.log("==========================");
            return tareas;
        }
        console.log("Tareas relacionadas encontradas");
        for (const grupo of tareasRelacionadas) {
            console.log("=================================");
            console.log(`\n Palabra coincidente: ${grupo.palabra}\n`);
            for (const tarea of grupo.tareas) {
                console.log(`[${tarea.getId()}] ${tarea.getTitulo()}`);
            }
        }
        const coincidenciasUnicas = [...new Map(tareasRelacionadas.flatMap(grupo => grupo.tareas).map(tarea => [tarea.getId(), tarea])).values()];
        return await preDetalleId(tareas, coincidenciasUnicas);
    }
    if (respuesta === 3) {
        const tareasVencidas = consultarTareasVencidas(tareas, fechaActual);
        if (tareasVencidas.length === 0) {
            console.log("======================");
            console.log("NO HAY TAREAS VENCIDAS");
            console.log("======================");
            return tareas;
        }
        console.log("TAREAS VENCIDAS ENCONTRADAS:");
        for (const tarea of tareasVencidas) {
            console.log(`[${tarea.getId()}] ${tarea.getTitulo()}`);
        }
        return await preDetalleId(tareas, tareasVencidas);
    }
    return tareas;
};
//# sourceMappingURL=consultasMenu.js.map