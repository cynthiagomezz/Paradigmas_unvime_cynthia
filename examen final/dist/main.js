import { Tarea } from "./Dominio/Tarea.js";
import { agregarTareaMenu } from "./Interfaz/agregarTareaMenu.js";
import { buscarTareaMenu } from "./Interfaz/buscarTareaMenu.js";
import { mostrarTareaMenu } from "./Interfaz/mostrarTareasMenu.js";
import { preguntar, rl } from "./Interfaz/entrada.js";
import { mostrarEstadisticas } from "./Interfaz/mostrarEstadisticas.js";
import { leerDatos, guardarDatosJson } from "./Infraestructura/archivos.js";
import { mainConsultas } from "./Interfaz/consultasMenu.js";
export let tareas = [];
//FUNCION PRINCIPAL
const main = async () => {
    let datosRecuperados = await leerDatos();
    tareas = [...datosRecuperados];
    while (true) {
        console.log("===== GESTOR DE TAREAS =====");
        console.log("[1] Agregar Tarea");
        console.log("[2] Ver mis tareas");
        console.log("[3] Buscar una tarea");
        console.log("[4] Estadisticas");
        console.log("[5] Consultas");
        console.log("[0] Salir");
        let opcMenu = await preguntar("Ingrese una opcion:\n");
        if (!Number.isInteger(Number(opcMenu)) || Number(opcMenu) < 0 || Number(opcMenu) > 5 || opcMenu.trim() === "") {
            console.log("Opcion invalida. Ingrese una opcion valida");
            continue;
        }
        switch (opcMenu) {
            case "1":
                tareas = await agregarTareaMenu(tareas);
                break;
            case "2":
                tareas = await mostrarTareaMenu(tareas);
                break;
            case "3":
                tareas = await buscarTareaMenu(tareas);
                break;
            case "4":
                await mostrarEstadisticas(tareas);
                break;
            case "5":
                tareas = await mainConsultas(tareas);
                break;
        }
        if (opcMenu === "0") {
            rl.close();
            break;
        }
    }
};
main();
//# sourceMappingURL=main.js.map