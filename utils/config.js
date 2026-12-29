import mongoose from 'mongoose';
import { env } from './env.js';
export const connectdb = async () => {
    try {
        await mongoose.connect(env.MONGO_URL);
        console.log("db connected");
    } catch (error) {
        console.log("db not connected")
        throw error;
    }
}