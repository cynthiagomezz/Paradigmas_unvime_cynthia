//IMPORTACIONES
import {Tarea,type Estado, type Dificultad} from "./Tarea.js";
//AGREGAR TAREA

 
 export const agregarTarea = (tareas:Tarea[],nuevaTarea:Tarea):Tarea[] =>{
    const nuevaLista = [...tareas,nuevaTarea];
    return nuevaLista;
 }


//BUSCAR TAREA

export const buscarTarea=(tareas:Tarea[],titulo:string):Tarea[]=>{
    if(titulo.trim()=== ""){
        return [];
    }
    return tareas.filter(t=> t.getTitulo().toLowerCase().includes(titulo.trim().toLowerCase()));

}
//EDITAR TAREA


export const crearTareaEditada = (encontrada:Tarea,nuevoTitulo:string,nuevaDescripcion:string ,
nuevoEstado:Estado | undefined,nuevaDificultad:Dificultad|undefined,
nuevoVencimiento:string,fechaActual:Date):Tarea =>{
    let fecha:Date | null = encontrada.getVencimiento();
    if(nuevoVencimiento === "null"){
        fecha= null;
    }
    else if (nuevoVencimiento.trim() !== "" && nuevoVencimiento !== null){
    const partes = nuevoVencimiento.split("/");
    const dia = Number(partes[0]);
    const mes = Number(partes[1]);
    const anio = Number(partes[2]);
    fecha = new Date(anio,(mes-1), dia);}
    
    const tituloFinal = nuevoTitulo.trim() !== ""?nuevoTitulo.trim() : encontrada.getTitulo();

    const descripcionFinal = nuevaDescripcion.trim() !== "" ? nuevaDescripcion.trim(): encontrada.getDescripcion();

    const estadoFinal = nuevoEstado ?? encontrada.getEstado();

    const dificultadFinal = nuevaDificultad ?? encontrada.getDificultad();
    
    const nuevaTarea = new Tarea([],tituloFinal,descripcionFinal,fecha,{
        id: encontrada.getId(),
        creacion: encontrada.getCreacion(),
        edicion: fechaActual,
        estado: estadoFinal,
        dificultad:dificultadFinal,
    }
    );
    return nuevaTarea;
}

export const reemplazarTarea=(tareas:Tarea[], nuevaTarea:Tarea):Tarea[]=>{
    return tareas.map(tarea => tarea.getId() === nuevaTarea.getId() ? nuevaTarea : tarea);
} 

//ELIMINAR TAREA

export const eliminarTarea = (tareas:Tarea[],encontrada:Tarea):Tarea[]=>{
    let nuevaLista= tareas.filter(tarea=> tarea.getId() !== encontrada.getId());
    return nuevaLista;
}

//filtrar

export const filtrarPorEstado=(tareas:Tarea[], estado:Estado):Tarea[] =>{
    const filtradas = tareas.filter(t => t.getEstado() === estado);
    return filtradas;
}

export const buscarPorId = (tareas:Tarea[],id:number):Tarea| undefined=>{
    const encontrada= tareas.find(t => t.getId() === id);
    return encontrada;
}