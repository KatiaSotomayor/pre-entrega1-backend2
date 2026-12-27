# Pre-entrega 1 - Curso CODERHOUSE Backend II

## Requisitos
Contar con
- Node.js v18 o superior
- npm (incluido con Node)
- MongoDB corriendo localmente o una URI de Mongo Atlas
- Git

## Instalación
Clonar el repositorio y luego, desde la raíz ejecutar el siguiente comando

```bash
npm install
```

## Variable,Descripción,Ejemplo
PORT=Puerto donde escucha el servidor
Ejemplo: 8080

NODE_ENV=Entorno
Ejemplo: development

MONGO_URL=URI de conexión a MongoDB
Ejemplo: mongodb://localhost:27017/eventos

## Estructura
```text
pre-entrega 2/
├── src/
│   ├── config/
│   │   ├── config.js
│   │   └── database.js
│   ├── controllers/
│   │   ├── events.controller.js
│   │   └── health.controller.js
│   │   ├── sessions.controller.js
│   ├── dao/
│   │   └── event.dao.js
│   │   └── users.dao.js
│   ├── middlewares/
│   │   └── errorHandler.js
│   ├── models/
│   │   ├── Event.js
│   │   └── User.js
│   ├── repositories/
│   │   └── users.repository.js
│   ├── routes/
│   │   ├── events.router.js
│   │   ├── health.router.js
│   │   └── sessions.router.js
│   ├── services/
│   │   └── events.service.js
│   │   └── sessions.service.js
│   ├── utils/
│   │   └── hash.js
│   ├── app.js
│   └── server.js
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Comandos
```bash
npm start         # Levanta el servidor
npm start dev     # Levanta el servidor en modo producción
npm test          # Ejecuta en modo testeo
```

## Probar Endpoint
Usar Postman para Visual Studio Code y probar el método POST para el siguiente endpoint.
```
http://localhost:PORT/api/sessions/register
```
La parte de PORT se debe ingresar el puerto configurado en PORT dentro de .env
Luego, en la sección de Body, se selecciona raw y formato JSON.

### Ejemplos

1. Registro Exitoso
POST
```
{
  "first_name": "Juanchito",
  "last_name": "del Serro",
  "email": "  juanchito.delserro@example.com  ",
  "password": "Contra123!"
}
```
Resultado esperado: 201 Created.

2. Intento de Inyección de Rol
POST
```
{
  "first_name": "Tester",
  "last_name": "Admin",
  "email": "admin.juanchito@example.com",
  "password": "Contra123!",
  "role": "admin"
}
```
Resultado esperado: 201 Created.

3. Conflicto por Email duplicado
POST
```
{
  "first_name": "Juanchito",
  "last_name": "del Serro",
  "email": "  juanchito.delserro@example.com  ",
  "password": "Contra123!"
}
```
Resultado esperado: 409 Conflict.

4. Campos Obligatorios Faltantes
POST
```
{
  "first_name": "Juanchito",
  "email": "  juanchito.delserro@example.com  ",
}
```
Resultado esperado: 400 Bad Request.

5. Formato de Email Inválido
POST
```
{
  "first_name": "Juanchito",
  "last_name": "del Serro",
  "email": "  juanchito.del-serro  ",
  "password": "Contra123!"    
}

```
Resultado esperado: 400 Bad Request.

6. Formato de Email Inválido
POST
```
{
  "first_name": "Juanchito",
  "last_name": "del Serro",
  "email": "  juanchito.delserro@example.com  ",
  "password": "123"
}
```
Resultado esperado: 400 Bad Request.

## Estudiante
Katia Sotomayor