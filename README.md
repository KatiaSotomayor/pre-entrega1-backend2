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
pre-entrega 1/
├── src/
│   ├── config/
│   │   ├── config.js
│   │   └── database.js
│   ├── controllers/
│   │   ├── events.controller.js
│   │   └── health.controller.js
│   ├── dao/
│   │   └── event.dao.js
│   ├── middlewares/
│   │   └── errorHandler.js
│   ├── models/
│   │   ├── Event.js
│   │   └── User.js
│   ├── repositories/
│   ├── routes/
│   │   ├── events.router.js
│   │   ├── health.router.js
│   │   └── sessions.router.js
│   ├── services/
│   │   └── events.service.js
│   ├── utils/
│   ├── app.js
│   └── server.js
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Comandos
```bash
npm run dev       # Levanta el servidor
npm start         # Levanta el servidor en modo producción
npm test          # Ejecuta en modo testeo
```

### Launchear proyecto en desarrollo
```bash
npm run start:dev
```

## Estudiante
Katia Sotomayor