import {Tarea} from "./Tarea.js";

export const vencePronto=(tarea:Tarea,fechaActual:Date):boolean=>{
    if(tarea.getVencimiento()=== null){
        return false
    }
    let compFechaLimite =new Date( fechaActual.getTime() + (72*60*60*1000));
    const fechaLimiteNormal = fechaNormalizada(compFechaLimite);
    let fechaTarea = new Date(tarea.getVencimiento()!.getTime());
    const fechaTareaNormal = fechaNormalizada(fechaTarea);
    const fechaActualNormal = fechaNormalizada(new Date(fechaActual.getTime()));
    return fechaTareaNormal >= fechaActualNormal&& fechaTareaNormal<= fechaLimiteNormal;
}

export const estaVencida=(tarea:Tarea, fechaActual:Date):boolean =>{
    if(tarea.getVencimiento() === null){
        return false;
    }
    const compfechaActual = fechaNormalizada(fechaActual).getTime();
    
    const fechaTarea = fechaNormalizada(tarea.getVencimiento()!).getTime();
    return compfechaActual > fechaTarea;

}

const fechaNormalizada=(fecha:Date):Date=>{
    return new Date(fecha.getFullYear(),fecha.getMonth(),fecha.getDate());
}

//crear fecha valida.
export const crearFecha=(ingresarFecha:string):Date=>{
    let partes = ingresarFecha.split("/"); 
    const dia = Number(partes[0]);
    const mes = Number(partes[1]);
    const anio = Number(partes[2]);

    const fecha = new Date(anio, (mes-1), dia);
    return fecha
}