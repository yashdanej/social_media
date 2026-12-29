import jwt from 'jsonwebtoken';
import { env } from './env.js';
import { sendError } from './globalErrorHandler.js';

export const auth = async (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(" ")[1];
        let decoded;
        if(token){
            decoded = jwt.verify(token, env.SECRET_KEY);
            console.log("decoded", decoded);
        }else{
            throw sendError("token required", "token required", 500);
        }
        req.user = decoded
        next();
    } catch (error) {
        console.log('error from me user', error.message)
        throw sendError(error.message, error, 500);
    }
}