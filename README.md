# TechLab Backend API

API REST desarrollada con **Node.js** y **Express** para la gestión del catálogo de productos de **TechLab**, con autenticación mediante **JWT** y persistencia en **Firebase Firestore**.

## Arquitectura del proyecto

- `index.js`: punto de entrada y configuración del servidor Express, CORS, body parser, rutas y manejo de errores (`404` y errores generales).
- `src/config/`: configuración e inicialización de Firebase / Firestore.
- `src/routes/`: definición de rutas de autenticación (`auth.routes.js`) y productos (`products.routes.js`).
- `src/controllers/`: manejo de peticiones HTTP, validaciones y respuestas con códigos de estado adecuados.
- `src/services/`: lógica de negocio que conecta controladores y modelos.
- `src/models/`: acceso a datos y operaciones contra Firestore.
- `src/middlewares/`: middleware de autenticación JWT y control de errores.

## Instalación y ejecución

1. Clonar el repositorio:
   ```bash
   git clone [https://github.com/jobger/techlab-backend-node.git](https://github.com/jobger/techlab-backend-node.git)
   cd techlab-backend-node
   ```
