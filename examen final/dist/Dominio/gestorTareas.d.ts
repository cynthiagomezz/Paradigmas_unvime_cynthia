import { Tarea, type Estado, type Dificultad } from "./Tarea.js";
export declare const agregarTarea: (tareas: Tarea[], nuevaTarea: Tarea) => Tarea[];
export declare const buscarTarea: (tareas: Tarea[], titulo: string) => Tarea[];
export declare const crearTareaEditada: (encontrada: Tarea, nuevoTitulo: string, nuevaDescripcion: string, nuevoEstado: Estado | undefined, nuevaDificultad: Dificultad | undefined, nuevoVencimiento: string, fechaActual: Date) => Tarea;
export declare const reemplazarTarea: (tareas: Tarea[], nuevaTarea: Tarea) => Tarea[];
export declare const eliminarTarea: (tareas: Tarea[], encontrada: Tarea) => Tarea[];
export declare const filtrarPorEstado: (tareas: Tarea[], estado: Estado) => Tarea[];
export declare const buscarPorId: (tareas: Tarea[], id: number) => Tarea | undefined;
//# sourceMappingURL=gestorTareas.d.ts.map