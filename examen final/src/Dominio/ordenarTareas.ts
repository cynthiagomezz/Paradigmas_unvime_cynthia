import {Tarea} from "./Tarea.js";

export const ordenarAlfabeticamente=(tareas:Tarea[]):Tarea[]=>{
    let nuevaLista = tareas.toSorted((a,b)=> a.getTitulo().localeCompare(b.getTitulo()));
    return nuevaLista;
}

export const ordenarPorVencimiento=(tareas:Tarea[]):Tarea[]=>{
    let sinVencimiento = tareas.filter(tarea=> tarea.getVencimiento() === null);
    let conVencimiento = tareas.filter(tarea=> tarea.getVencimiento() !== null).toSorted((a,b)=> a.getVencimiento()!.getTime() - b.getVencimiento()!.getTime());
    const nuevaLista = [...conVencimiento,...sinVencimiento];
    return nuevaLista;
}

export const ordenarPorCreacion=(tareas:Tarea[]):Tarea[]=>{
    const nuevaLista = tareas.toSorted((a,b)=> a.getCreacion().getTime() - b.getCreacion().getTime());
    return nuevaLista;
}

export const ordenarPorDificultad=(tareas:Tarea[]):Tarea[]=>{
    const nuevaLista = tareas.toSorted((a,b)=>b.getDificultad() - a.getDificultad() );
    return nuevaLista;
}