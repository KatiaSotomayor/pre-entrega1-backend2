import dotenv from 'dotenv';

dotenv.config();

//Para chequear que se tomen bien los parametros del .env
console.log('PORT:', process.env.PORT);
console.log('NODE_ENV:', process.env.NODE_ENV);
console.log('MONGO_URL configurada:', Boolean(process.env.MONGO_URL));

export const config = {
    port: Number(process.env.PORT) || 3000,
    nodeEnv: process.env.NODE_ENV ?? 'development',
    mongoUrl: process.env.MONGO_URL,
}