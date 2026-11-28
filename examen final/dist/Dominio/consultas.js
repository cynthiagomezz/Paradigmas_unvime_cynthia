//(prioridadalta)(tareas relacionadas)(tareas vencidas)
import logic from "logicjs";
import { estaVencida, vencePronto } from "../Dominio/fechas.js";
const { lvar, eq, or, and, run } = logic;
import { Tarea } from "./Tarea.js";
//Consulta prioridad Alta
export const consultarPrioridadAlta = (tareas, fechaActual) => {
    return tareas.filter((tarea) => {
        const dificultad = lvar();
        const cercaDeVencer = lvar();
        const consulta = and(eq(dificultad, tarea.getDificultad()), eq(cercaDeVencer, vencePronto(tarea, fechaActual)), or(eq(dificultad, 3), eq(cercaDeVencer, true)));
        return run(consulta, [dificultad, cercaDeVencer]).length > 0;
    });
};
//consulta tareas relacionadas
const obtenerPalabrasTitulo = (titulo) => {
    return titulo.toLowerCase().split(/\s+/).filter(tit => tit.length > 2 && !palabrasComunes.has(tit));
};
const palabrasComunes = new Set([
    "el", "la", "las", "los", "con", "al", "y", "o", "que", "mi", "mis", "al", "de", "del", "por", "con", "para", "a", "si", "no", "su", "sus"
]);
export const consultarTareasRelacionadas = (tareas) => {
    const palabras = [...new Set(tareas.flatMap(tarea => obtenerPalabrasTitulo(tarea.getTitulo())))];
    return palabras.flatMap(palabra => {
        const tareasCoincidentes = tareas.filter(tarea => {
            const palabrasTitulo = obtenerPalabrasTitulo(tarea.getTitulo());
            return palabrasTitulo.some(palabraTitulo => {
                const palabraLogica = lvar();
                const consulta = and(eq(palabraLogica, palabra), eq(palabraLogica, palabraTitulo));
                return run(consulta, [palabraLogica]).length > 0;
            });
        });
        if (tareasCoincidentes.length < 2) {
            return [];
        }
        return [{ palabra, tareas: tareasCoincidentes }];
    });
};
// Consultar tareas vencidas
export const consultarTareasVencidas = (tareas, fechaActual) => {
    return tareas.filter(tarea => {
        const yaVencio = lvar();
        const resultado = estaVencida(tarea, fechaActual);
        const consulta = and(eq(yaVencio, resultado), eq(yaVencio, true));
        return run(consulta, [yaVencio]).length > 0;
    });
};
//# sourceMappingURL=consultas.js.map