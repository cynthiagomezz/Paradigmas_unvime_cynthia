export declare const recibirFecha: () => Date;
export type Estado = 1 | 2 | 3 | 4;
export type Dificultad = 1 | 2 | 3;
export declare class Tarea {
    private id;
    private titulo;
    private descripcion;
    private estado;
    private vencimiento;
    private creacion;
    private edicion;
    private dificultad;
    constructor(tareas: Tarea[], titulo: string, descripcion: string, vencimiento: Date | null, datosOriginales?: {
        id: number;
        creacion: Date;
        edicion: Date;
        estado: Estado;
        dificultad: Dificultad;
    });
    getId: () => number;
    getTitulo: () => string;
    getDescripcion: () => string;
    getEstado: () => Estado;
    getDificultad: () => Dificultad;
    getVencimiento: () => Date | null;
    getCreacion: () => Date;
    getEdicion: () => Date;
}
//# sourceMappingURL=Tarea.d.ts.map