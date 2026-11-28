import * as readline from "node:readline";
export const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
export const preguntar = (mensaje) => {
    return new Promise((resolve) => {
        rl.question(mensaje, (respuesta) => {
            resolve(respuesta);
        });
    });
};
//# sourceMappingURL=entrada.js.map