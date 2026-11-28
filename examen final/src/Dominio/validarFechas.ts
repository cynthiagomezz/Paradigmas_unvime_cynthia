//VALIDAR VENCIMIENTO 
export const validarFormatoFecha=(vencimiento:string):boolean=>{
    const patron = /^\d{2}\/\d{2}\/\d{4}$/;
    return patron.test(vencimiento);
}

export const validarFechaReal=(vencimiento:string):boolean=>{
    const partes = vencimiento.split("/");
    const dia = Number(partes[0]);
    const mes = Number(partes[1]);
    const anio = Number(partes[2]);
    const fecha = new Date(anio,(mes-1), dia);

    const diaValido = fecha.getDate()=== dia;
    const mesValido = fecha.getMonth() === mes - 1;
    const anioValido = fecha.getFullYear() === anio;

    return diaValido && mesValido && anioValido;
       
}

const fechaPosterior = (vencimiento:string, fechaActual:Date):boolean =>{
    const partes = vencimiento.split("/");
    const dia = Number(partes[0]);
    const mes = Number(partes[1]);
    const anio = Number(partes[2]);

    const fecha = new Date(anio, (mes-1), dia);
    const diaActual = fechaActual.getDate();
    const mesActual = fechaActual.getMonth() ;
    const anioActual = fechaActual.getFullYear();

    const diaHoy = new Date(anioActual,mesActual,diaActual);
    return fecha >= diaHoy;
}

export const validarVencimiento= (vencimiento:string,fechaActual:Date):boolean=>{
    if(vencimiento.trim() === ""){
        return true;
    }
    if(!validarFormatoFecha(vencimiento)){
        return false;
    }
    if(!validarFechaReal(vencimiento)){
        return false;
    }
    if(!fechaPosterior(vencimiento,fechaActual)){
        return false;
    }
    
    return true;

}