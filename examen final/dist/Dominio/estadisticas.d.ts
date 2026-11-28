import { Tarea, type Estado, type Dificultad } from "./Tarea.js";
type ResultadoEstadistica<T> = {
    categoria: T;
    cantidad: number;
    porcentaje: number;
};
export declare const obtenerTotalTareas: (tareas: Tarea[]) => number;
export declare const obtenerEstadisticasEstado: (tareas: Tarea[]) => ResultadoEstadistica<Estado>[];
export declare const obtenerEstadisticasDificultad: (tareas: Tarea[]) => ResultadoEstadistica<Dificultad>[];
export {};
//# sourceMappingURL=estadisticas.d.ts.map