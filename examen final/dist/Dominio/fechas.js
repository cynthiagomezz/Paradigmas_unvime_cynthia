import { Tarea } from "./Tarea.js";
export const vencePronto = (tarea, fechaActual) => {
    if (tarea.getVencimiento() === null) {
        return false;
    }
    let compFechaLimite = fechaActual.getTime() + (72 * 60 * 60 * 1000);
    let fechaTarea = tarea.getVencimiento().getTime();
    return fechaTarea >= fechaActual.getTime() && fechaTarea <= compFechaLimite;
};
export const estaVencida = (tarea, fechaActual) => {
    if (tarea.getVencimiento() === null) {
        return false;
    }
    const compfechaActual = fechaNormalizada(fechaActual).getTime();
    const fechaTarea = fechaNormalizada(tarea.getVencimiento()).getTime();
    return compfechaActual > fechaTarea;
};
const fechaNormalizada = (fecha) => {
    return new Date(fecha.getFullYear(), fecha.getMonth(), fecha.getDate());
};
//crear fecha valida.
export const crearFecha = (ingresarFecha) => {
    let partes = ingresarFecha.split("/");
    const dia = Number(partes[0]);
    const mes = Number(partes[1]);
    const anio = Number(partes[2]);
    const fecha = new Date(anio, (mes - 1), dia);
    return fecha;
};
//# sourceMappingURL=fechas.js.map