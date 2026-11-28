//(TOTALTAREAS)(TAREASPORESTADO)(TAREASPORDIFICULTAD)
import {Tarea,type Estado,type Dificultad} from "./Tarea.js";
type ResultadoEstadistica<T> ={
    categoria:T;
    cantidad: number;
    porcentaje:number;
};

const calcularPorcentaje = (cantidad:number,total:number):number =>{
    if(total === 0) return 0;

    return Number(((cantidad/total)*100).toFixed(2));
}

export const obtenerTotalTareas=(tareas:Tarea[]):number => {
    return tareas.length;
}

export const obtenerEstadisticasEstado=(tareas:Tarea[]):ResultadoEstadistica<Estado>[]=>{
    const total = obtenerTotalTareas(tareas);
    const estados:Estado[] = [1,2,3,4];
    return estados.map(estado=>{
        const cantidad = tareas.filter(
            tarea=> tarea.getEstado() === estado
        ).length;
        return {
            categoria: estado,
            cantidad,
            porcentaje: calcularPorcentaje(cantidad,total)
        };
    })
}
export const obtenerEstadisticasDificultad=(tareas:Tarea[]):ResultadoEstadistica<Dificultad>[]=>{
    const total = obtenerTotalTareas(tareas);
    const dificultad:Dificultad[] = [1,2,3];

    return dificultad.map(dificultadActual=>{
        const cantidad = tareas.filter(tarea=> tarea.getDificultad()=== dificultadActual).length;
        return{
            categoria: dificultadActual,
            cantidad,
            porcentaje:calcularPorcentaje(cantidad,total)
        }
    } )
}