import mongoose from "mongoose";

export async function connectDB(mongoUrl) {
    if(!mongoUrl) {
        throw new Error('MONGO_URL debe estar definida obligatoriamente');
    }
    try { 
        await mongoose.connect(mongoUrl);
        console.log('Conexión a MongoDB establecida');
    }
    catch (error) {
        console.error('No se ha podido establecer conexión a MongoDB', error.message);
        throw error;
    }
}