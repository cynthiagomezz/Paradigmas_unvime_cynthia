
const ultimoId=(tareas:Tarea[]):number=>{
    if(tareas.length===0){
        return 1;
    }
    const ids = tareas.map(t => t.getId());
    const elMayor = Math.max(...ids) +1;
    return elMayor;
}

export const recibirFecha=()=>{
    const fecha = new Date();
    return fecha;
}


//CREAR TAREA
export type Estado = 1 | 2 | 3| 4;
export type Dificultad = 1 | 2 | 3;
export class Tarea{
    private id: number;
    private titulo: string;
    private descripcion: string;
    private estado: Estado = 1 ;
    private vencimiento: Date | null;
    private creacion: Date;
    private edicion: Date;
    private dificultad: Dificultad=1;

    constructor(tareas:Tarea[],titulo:string,descripcion:string,vencimiento:Date|null,datosOriginales?:{
        id:number;
        creacion:Date;
        edicion:Date;
        estado:Estado;
        dificultad:Dificultad;
    }){
        this.id =datosOriginales?.id ?? ultimoId(tareas);
        this.titulo = titulo;
        this.descripcion=descripcion;
        this.vencimiento = vencimiento;
        this.creacion= datosOriginales?.creacion?? recibirFecha();
        this.edicion= datosOriginales?.edicion ?? recibirFecha();
        this.estado = datosOriginales?.estado ?? 1;
        this.dificultad = datosOriginales?.dificultad ?? 1;

    }

    public getId=()=>{
        return this.id;
    }
    public getTitulo = ()=>{
        return this.titulo;
    }
    
    public getDescripcion=()=>{
        return this.descripcion;
    }
    
    public getEstado=()=>{
        return this.estado;
    }
    
    public getDificultad=()=>{
        return this.dificultad;
    }
    
    public getVencimiento=()=>{
        return this.vencimiento;
    }

    
    public getCreacion=()=>{
        return this.creacion;
    }
    
    public getEdicion=()=>{
        return this.edicion;
    }
    
}