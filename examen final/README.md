# Sistema de Gestion de Tareas

## Descripcion

Este proyecto consiste en una aplicacion de consola desarrollada en TypeScript para gestionar tareas personales.
Permite crear,editar, eliminar buscar y organizar tareas ademas de realizar consultas y obtener estadisticas.

El proyecto fue realizado como trabajo final de la materia Paradigmas de Programacion y reune diferentes enfoques de programacion para resolver un mismo problema.

## Tecnologias utilizadas

- TypeScript
- Node.js
- LogicJS
- JSON

## Paradigmas utilizados

El proyecto integra diferentes paradigmas de programacion:

- **Programacion Estructurada:** Organiza el flujo del programa mediante funciones, estructuras de control y procedimientos.

- **Programacion Orientada a Objetos:** Utiliza clases y objetos para representar y administrar las tareas.

- **Programacion funcional:** Aplica funciones que trabajan sobre los datos y, cuando corresponde, generan nuevas estructuras sin modificar las originales.

- **Programacion logica:** Utiliza LogicJS para realizar consultas y establecer relaciones entre tareas.

## Funcionalidades

La aplicacion permite:
- Crear , editar y eliminar tareas.
- Buscar tareas por titulo.
- Filtrar tareas segun su estado.
- Ordenar tareas por distintos criterios.
- Obtener estadisticas sobre las tareas.
- Consultar tareas con dificultad alta o cerca a vencer.
- Guardar y recuperar la informacion mediante archivos JSON.

## Estructura del proyecto

El codigo fuente se organiza en diferentes directorios segun la responsabilidad de cada modulo:

- `Dominio`: Contiene la logica relacionada con las tareas,sus operaciones y consultas.

- `Infraestructura`:  Contiene las funciones relacionadas con el almacenamiento de datos.

- `Interfaz`: Contiene los modulos que gestionan la interaccion del usuario.

- `main.ts`: Punto de entrada de la aplicacion.

## Instalacion y ejecucion 

Requisitos previos:
- Node.js instalado.
- npm disponible.

Instalacion:

- Clonar el repositorio y acceder a la carpeta del proyecto.
Instalar las dependencias:

```bash
npm install
```

Ejecutar la aplicacion usando el siguiente comando:

```bash
npx tsx src/main.ts
```


## Almacenamiento de datos

La aplicacion utiliza archivos JSON para guardar informacion de las tareas.

Los datos se almacenan de forma persistente, por lo que pueden recuperarse al volver a ejecutar el programa.

## Uso de herramientas de inteligencia artificial

Se utilizo ChatGPT como herramienta de apoyo durante el desarrollo del proyecto para revisar errores, aprender conceptos nuevos y mejorar la implementacion.

La implementacion y las decisiones finales fueron revisadas durante el proceso de desarrollo.

## Autora

Milagros Cynthia Abigail Gomez

Proyecto final de Paradigmas de Programacion.

Universidad Nacional de Villa Mercedes (UnViMe).