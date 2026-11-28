//(TOTALTAREAS)(TAREASPORESTADO)(TAREASPORDIFICULTAD)
import { Tarea } from "./Tarea.js";
const calcularPorcentaje = (cantidad, total) => {
    if (total === 0)
        return 0;
    return Number(((cantidad / total) * 100).toFixed(2));
};
export const obtenerTotalTareas = (tareas) => {
    return tareas.length;
};
export const obtenerEstadisticasEstado = (tareas) => {
    const total = obtenerTotalTareas(tareas);
    const estados = [1, 2, 3, 4];
    return estados.map(estado => {
        const cantidad = tareas.filter(tarea => tarea.getEstado() === estado).length;
        return {
            categoria: estado,
            cantidad,
            porcentaje: calcularPorcentaje(cantidad, total)
        };
    });
};
export const obtenerEstadisticasDificultad = (tareas) => {
    const total = obtenerTotalTareas(tareas);
    const dificultad = [1, 2, 3];
    return dificultad.map(dificultadActual => {
        const cantidad = tareas.filter(tarea => tarea.getDificultad() === dificultadActual).length;
        return {
            categoria: dificultadActual,
            cantidad,
            porcentaje: calcularPorcentaje(cantidad, total)
        };
    });
};
//# sourceMappingURL=estadisticas.js.map