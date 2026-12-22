import app from './app.js'
import { config } from './config/config.js';
import {connectDB} from './config/database.js';

await connectDB(config.mongoUrl);

const PORT = config.port

app.listen(PORT, () => {
    console.log(`Servidor escuchando en el puerto ${PORT}`);
});