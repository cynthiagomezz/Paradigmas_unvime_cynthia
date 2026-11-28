//validar estado

export const validarEstado =(estado:number):boolean=>{
    return Number.isInteger(estado) && estado>=1 && estado <= 4;
}

export const validarTitulo=(titulo:string):boolean=>{
    return titulo.trim().length>=5 && titulo.trim().length <=100 && typeof titulo === "string";
}
export const validarDescripcion=(descripcion:string):boolean=>{
    return descripcion.length<= 500;
}