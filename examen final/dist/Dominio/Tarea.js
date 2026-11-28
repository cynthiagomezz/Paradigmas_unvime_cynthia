const ultimoId = (tareas) => {
    if (tareas.length === 0) {
        return 1;
    }
    const ids = tareas.map(t => t.getId());
    const elMayor = Math.max(...ids) + 1;
    return elMayor;
};
export const recibirFecha = () => {
    const fecha = new Date();
    return fecha;
};
export class Tarea {
    id;
    titulo;
    descripcion;
    estado = 1;
    vencimiento;
    creacion;
    edicion;
    dificultad = 1;
    constructor(tareas, titulo, descripcion, vencimiento, datosOriginales) {
        this.id = datosOriginales?.id ?? ultimoId(tareas);
        this.titulo = titulo;
        this.descripcion = descripcion;
        this.vencimiento = vencimiento;
        this.creacion = datosOriginales?.creacion ?? recibirFecha();
        this.edicion = datosOriginales?.edicion ?? recibirFecha();
        this.estado = datosOriginales?.estado ?? 1;
        this.dificultad = datosOriginales?.dificultad ?? 1;
    }
    getId = () => {
        return this.id;
    };
    getTitulo = () => {
        return this.titulo;
    };
    getDescripcion = () => {
        return this.descripcion;
    };
    getEstado = () => {
        return this.estado;
    };
    getDificultad = () => {
        return this.dificultad;
    };
    getVencimiento = () => {
        return this.vencimiento;
    };
    getCreacion = () => {
        return this.creacion;
    };
    getEdicion = () => {
        return this.edicion;
    };
}
//# sourceMappingURL=Tarea.js.map