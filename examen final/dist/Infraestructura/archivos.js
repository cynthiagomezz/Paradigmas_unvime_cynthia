//ARCHIVO 
import fs from "node:fs/promises";
import { Tarea } from "../Dominio/Tarea.js";
//Leer Archivo 
export const leerDatos = async () => {
    try {
        const recuperarDatos = await fs.readFile("./tareas.json", "utf8");
        const datosJson = JSON.parse(recuperarDatos);
        const datos = datosJson;
        let fechasCorregidas = datos.map(d => ({
            ...d,
            creacion: new Date(d.creacion),
            edicion: new Date(d.edicion),
            vencimiento: d.vencimiento !== null ? new Date(d.vencimiento) : null,
        }));
        const instanciasTareas = fechasCorregidas.map(t => new Tarea([], t.titulo, t.descripcion, t.vencimiento, {
            id: t.id,
            creacion: t.creacion,
            edicion: t.edicion,
            estado: t.estado,
            dificultad: t.dificultad
        }));
        return instanciasTareas;
    }
    catch (error) {
        if (error instanceof Error && "code" in error) {
            if (error.code === "ENOENT") {
                console.error("No se encontro el archivo");
                return [];
            }
        }
        if (error instanceof SyntaxError) {
            console.error("El archivo contiene JSON corrupto.");
            await fs.copyFile("./tareas.json", "./tareas.json.corrupto");
            console.error("Se creo una copia del archivo corrupto par4a convervarlo");
            return [];
        }
        throw error;
    }
};
//guardarDatos
export const guardarDatosJson = async (tareas) => {
    let datosAjson = JSON.stringify(tareas, null, 2);
    try {
        await fs.writeFile("./tareas.json", datosAjson);
        console.log("¡DATOS GUARDADOS CON EXITO!");
        return true;
    }
    catch (error) {
        console.log("Se produjo un error. Los datos no se guardaron correctamente");
        return false;
    }
};
//# sourceMappingURL=archivos.js.map