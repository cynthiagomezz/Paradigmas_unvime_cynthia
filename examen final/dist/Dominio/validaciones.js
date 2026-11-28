//validar estado
export const validarEstado = (estado) => {
    return Number.isInteger(estado) && estado >= 1 && estado <= 4;
};
export const validarTitulo = (titulo) => {
    return titulo.trim().length >= 5 && titulo.trim().length <= 100 && typeof titulo === "string";
};
export const validarDescripcion = (descripcion) => {
    return descripcion.length <= 500;
};
//# sourceMappingURL=validaciones.js.map