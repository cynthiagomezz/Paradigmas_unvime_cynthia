declare module "logicjs"{
    const logic:{
    lvar: (...args:any[])=> any;
    eq: (...args:any[])=>any;
    or: (...args:any[])=>any;
    and:(...args:any[])=>any;
    run:(...args:any[])=>any;};

    export = logic;
}