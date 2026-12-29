import dotenv from 'dotenv';
dotenv.config();

export const env = {
    PORT: process.env.PORT,
    SECRET_KEY: process.env.SECRET_KEY,
    MONGO_URL: process.env.MONGO_URL
}