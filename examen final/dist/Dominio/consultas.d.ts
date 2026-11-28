import { Tarea } from "./Tarea.js";
export declare const consultarPrioridadAlta: (tareas: Tarea[], fechaActual: Date) => Tarea[];
export type GrupoRelacion = {
    palabra: string;
    tareas: Tarea[];
};
export declare const consultarTareasRelacionadas: (tareas: Tarea[]) => GrupoRelacion[];
export declare const consultarTareasVencidas: (tareas: Tarea[], fechaActual: Date) => Tarea[];
//# sourceMappingURL=consultas.d.ts.map