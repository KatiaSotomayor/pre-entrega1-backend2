# Pre-entrega 1 - Curso CODERHOUSE Backend II

## Información del Proyecto
### Temática
API Backend plataforma de eventos
### Tecnologías
- Mongoose
- JavaScript
- Express

## Estructura
```text
proyecto-eventos/
├── src/
│   ├── app.js
│   ├── server.js             
│   ├── config/
│   ├── routes/
│   │   ├── events.router.js
│   │   └── sessions.router.js
│   ├── controllers/
│   ├── services/
│   ├── repositories/
│   ├── dao/
│   ├── models/
│   │   ├── User.js
│   │   └── Event.js
│   ├── middlewares/
│   └── utils/
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Comandos
### Launchear proyecto en desarrollo
```bash
npm run start:dev
```

## Variables de Entorno
PORT= Puerto listening
NODE_ENV= El entorno en el que se opera
MONGO_URL= El link a la base de datos de Mongoose
JWT_SECRET= Clave Secreta para JSON Web Tokens

## Estudiante
Katia Sotomayor