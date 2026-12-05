import {obtenerTotalTareas,obtenerEstadisticasDificultad,obtenerEstadisticasEstado} from "../Dominio/estadisticas.js";
import {preguntar} from "./entrada.js";
import {Tarea,type Estado, type Dificultad} from "../Dominio/Tarea.js";

export const estadosEstadistica =(tareas:Tarea[])=>{
    const nombresEstados:Record<Estado,string> = {1:"Pendiente",2:"En proceso",3:"Terminadas",4:"Canceladas"};
        const datosEstado = obtenerEstadisticasEstado(tareas);
        datosEstado.forEach(d => {
            console.log(`${nombresEstados[d.categoria]}:[${d.cantidad}] tareas. % ${d.porcentaje}`);            
        });
}

export const dificultadEstadistica=(tareas:Tarea[])=>{
    const nombresDificultad: Record<Dificultad,string> = {1:"Facil",2:"Media",3:"Dificil"};
        const datosDificultad = obtenerEstadisticasDificultad(tareas);
        datosDificultad.forEach(d => {
            console.log(`${nombresDificultad[d.categoria]}:[${d.cantidad}] tareas. % ${d.porcentaje}`);            
        });
}

export const mostrarEstadisticas=async(tareas:Tarea[])=>{
    console.log("==============");
    console.log("BIENVENIDOS A LAS ESTADISTICAS");
    console.log("==============");
    console.log("[0] Volver");
    console.log("[1] Ver total de tareas");
    console.log("[2] Ver estadistica por estados");
    console.log("[3] Ver estadisticas por dificultad");
    console.log("[4] Informe general de estadisticas");
    let opc = Number( await preguntar("Ingrese una opcion: "));
    while(!Number.isInteger(opc)|| opc > 4|| opc <0 ){
        opc= Number(await preguntar("Ingrese una opcion valida: "));
    }
    if(opc === 0){
        return;
    }
    if(opc === 1){
        console.log(`La cantidad de tareas es: ${obtenerTotalTareas(tareas)}`);
        let opc = await preguntar("[0] Volver: ");
        while(Number(opc) !== 0){
            opc = await preguntar ("[0] Ingrese 0 para volver: ");
        }
        if(Number(opc) === 0){
            return tareas;
        }
    }
    if(opc === 2){
        
        estadosEstadistica(tareas);
        let opc = await preguntar("[0] Volver: ");
        while (Number(opc) !== 0){
            opc = await preguntar("[0] Ingrese 0 para volver al menu principal: ");
        }
        return tareas;
    }
    if(opc === 3 ){
        dificultadEstadistica(tareas);
        let opc = await preguntar("[0] Volver: ");
        while (Number(opc) !== 0){
            opc = await preguntar("[0] Ingrese 0 para volver al menu principal: ");
        }
        return tareas;
    }
    if(opc === 4){
        console.log("ESTADISTICAS GENERALES\n");
        console.log(`Cantidad de tareas:${obtenerTotalTareas(tareas)}`);

        console.log("PORCENTAJES DE TAREAS POR ESTADO: \n");
        estadosEstadistica(tareas);

        console.log("PORCENTAJE DE TAREAS POR DIFICULTAD: \n"),
        dificultadEstadistica(tareas);

        let opc = await preguntar("[0] Volver: ");
        while (Number(opc) !== 0){
            opc = await preguntar("[0] Ingrese 0 para volver al menu principal: ");
        }
        return tareas;
    }
}