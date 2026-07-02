# Kargoru - API de Registro de Envíos

Proyecto como un mini-sistema para registrar y consultar envíos de paquetes.

## Estructura del proyecto

```
kargoru-envios/
├── backend/    -> API en NestJS
└── frontend/   -> Interfaz simple en HTML/CSS/JS
```

## Instalación

### Backend

```bash
cd backend
npm install
cp .env.example .env
```

### Frontend

No requiere instalación, es HTML/CSS/JS plano.

## Ejecución

### Backend

```bash
cd backend
npm run start:dev
```

La API queda disponible en `http://localhost:3000`.
Documentación Swagger en `http://localhost:3000/api`.

### Frontend

Se puede abrir directamente el archivo `frontend/index.html` en el navegador,
o servirlo con un servidor simple:

```bash
cd frontend
npx http-server -p 8080
```

Y entrar a `http://localhost:8080`.

## Variables de entorno (backend)

Definidas en `backend/.env`:

| Variable | Descripción                          | Valor por defecto |
|----------|---------------------------------------|--------------------|
| PORT     | Puerto donde corre la API             | 3000               |
| DB_NAME  | Nombre del archivo de base de datos   | envios.sqlite      |

## Decisiones técnicas

- Se utilizó NestJS para desarrollar la API y TypeORM para el manejo de la base de datos.
- Se eligió SQLite para evitar depender de un gestor de base de datos externo y facilitar la ejecución del proyecto.
- Se configuró synchronize: true para que las tablas se creen automáticamente al iniciar la aplicación.
- Las fechas de creación y actualización se generan automáticamente mediante TypeORM.
- El frontend se desarrolló con HTML, CSS y JavaScript, ya que para esta prueba no era necesario utilizar un framework.
- Además de los requisitos principales, se implementó la eliminación de envíos y la actualización de su estado.
- La API se documentó con Swagger y también se incluye una colección de Postman para facilitar las pruebas.