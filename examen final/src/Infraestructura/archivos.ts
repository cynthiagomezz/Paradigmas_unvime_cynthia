//ARCHIVO 
import fs from "node:fs/promises";
import {Tarea,type Estado,type Dificultad} from "../Dominio/Tarea.js";
type DatosGuardados={
  id:number;
  titulo:string;
  descripcion:string;
  estado:Estado;
  dificultad:Dificultad;
  creacion:Date;
  edicion:Date;
  vencimiento:Date|null;
}

//Leer Archivo 
export const leerDatos=async ():Promise <Tarea[]>=> {
  try{
    const recuperarDatos = await fs.readFile("./tareas.json","utf8");
    const datosJson:unknown = JSON.parse(recuperarDatos);
    const datos = datosJson as DatosGuardados[];
    let fechasCorregidas = datos.map(d=>({
      ...d,
      creacion: new Date(d.creacion),
      edicion: new Date(d.edicion),
      vencimiento:d.vencimiento !== null ? new Date(d.vencimiento): null,}))
    
    const instanciasTareas = fechasCorregidas.map(t=>
      new Tarea([],t.titulo,t.descripcion,t.vencimiento,{
        id: t.id,
        creacion: t.creacion,
        edicion: t.edicion,
        estado: t.estado,
        dificultad: t.dificultad
      })
    );
    return instanciasTareas;
  }
  
  catch(error){
    if(error instanceof Error && "code" in error){
      if(error.code === "ENOENT"){
        console.error("No se encontro el archivo");
        return [];
      }
      
    }
    if(error instanceof SyntaxError){
      console.error("El archivo contiene JSON corrupto.");
      await fs.copyFile("./tareas.json","./tareas.json.corrupto");
      console.error("Se creo una copia del archivo corrupto par4a convervarlo");
      return [];
    }
    throw error;
  }}




//guardarDatos
export const guardarDatosJson=async(tareas:Tarea[]):Promise <Boolean>=>{
  let datosAjson = JSON.stringify(tareas,null,2);
  try{
    await fs.writeFile("./tareas.json",datosAjson);
    console.log("¡DATOS GUARDADOS CON EXITO!");
    return true;
  }
  catch(error){
    console.log("Se produjo un error. Los datos no se guardaron correctamente");
    return false;
  }
}

