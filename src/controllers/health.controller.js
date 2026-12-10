import { stat } from "node:fs"

export const getHealth = (req, res) => {
    res.status(200).json({
        status: 'ok',
        message: 'Servidor Activo'
    });
}