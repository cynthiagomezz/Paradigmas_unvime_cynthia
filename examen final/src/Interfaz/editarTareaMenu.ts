import { Tarea,type Estado, type Dificultad } from "../Dominio/Tarea.js";
import { validarTitulo,validarDescripcion } from "../Dominio/validaciones.js";
import { preguntar } from "./entrada.js";
import { validarEstado } from "../Dominio/validaciones.js";
import { validarVencimiento } from "../Dominio/validarFechas.js";
import { crearTareaEditada } from "../Dominio/gestorTareas.js";
//EDITAR TAREA INTERACCION CON EL USUARIO

export const editarTarea = async ( encontrada:Tarea):Promise<Tarea>=>{
    console.log("¿QUE DESEA EDITAR?\n");
    console.log(`Titulo: ${encontrada.getTitulo()}`);
    let nuevoTitulo:string = await preguntar("Ingrese un nuevo titulo o enter para dejar el titulo original: ");
    if(nuevoTitulo.trim() != ""){
        while(!validarTitulo(nuevoTitulo) ){
            nuevoTitulo = await preguntar("El titulo debe tener al menos 5 caracteres y maximo 100 caracteres: ");

            if(nuevoTitulo.trim() === ""){
                break;
            }
        }
    }
    console.log(`Descripcion: ${encontrada.getDescripcion()}`);
    let nuevaDescripcion:string = await preguntar("Ingrese una nueva descripcion o enter para dejar la descripcion original");
    if(nuevaDescripcion.trim() != ""){
        while(!validarDescripcion(nuevaDescripcion)){
            nuevaDescripcion = await preguntar("La descripcion debe tener maximo 500 caracteres: ");
        }
    }
    console.log(`Estado: ${encontrada.getEstado()}`);
    let estadoIngresado = await preguntar("Ingrese un nuevo estado o enter para dejar el estado original [1] Pendiente [2] En proceso [3] Terminada [4] Cancelada: ");
    let nuevoEstado:Estado = encontrada.getEstado();
    if(estadoIngresado.trim() != ""){
        while(!validarEstado(Number(estadoIngresado))){
            estadoIngresado = (await preguntar("Ingrese un estado valido: [1] Pendiente [2] En Proceso [3] Terminada [4]Cancelada"));
        }
        nuevoEstado = Number(estadoIngresado) as Estado;
    }
    
    console.log(`[4] Dificultad: ${encontrada.getDificultad()}`);
    let dificultadIngresada = await preguntar("Ingrese una nueva dificultad [1] Facil [2] Media [3] Dificil o enter para dejar la dificultad original: ");
    let nuevaDificultad:Dificultad = encontrada.getDificultad();
    if(dificultadIngresada !== ""){
        while(!Number.isInteger(Number(dificultadIngresada)) ||Number(dificultadIngresada)<1 || Number(dificultadIngresada)>3 ){
            dificultadIngresada = await preguntar("Ingrese una dificultad valida o enter para dejar la dificultad original");
        }
        nuevaDificultad = Number(dificultadIngresada) as Dificultad;
    }
    
    console.log(`[5] Fecha de vencimiento: ${encontrada.getVencimiento()}`);
    let nuevoVencimiento = await preguntar("Ingrese una nueva fecha de vencimiento o enter para dejar la fecha de vencimiento original. (Si quiere eliminar el vencimiento ingrese null): ");
        while(!validarVencimiento(nuevoVencimiento, new Date())&&nuevoVencimiento !== "null"&& nuevoVencimiento.trim() !== ""){
            nuevoVencimiento = await preguntar("Ingrese una fecha de vencimiento valida, enter para dejar el vencimiento anterior o null para eliminar el vencimiento: ");
        }
    
    

    const nuevaTarea = crearTareaEditada(encontrada,nuevoTitulo,nuevaDescripcion,nuevoEstado,nuevaDificultad,nuevoVencimiento,new Date());
    return nuevaTarea;
}
