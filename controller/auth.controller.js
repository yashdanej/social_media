import { user } from "../models/user.model.js";
import { env } from "../utils/env.js";
import { sendError } from "../utils/globalErrorHandler.js";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export const registerUser = async (req, res) => {
    try {
        const password = await bcrypt.hash(req.body.password, 10);
        const newuser = await new user({
            ...req.body,
            password
        });
        await newuser.save();
        return res.status(200).json({
            success: true,
            message: "registered successful"
        });
    } catch (error) {
        console.log('error from registered user', error.message)
        throw sendError(error.message, error, 500);
    }
}

export const loginUser = async(req, res) => {
    try {
        const data = await user.findOne({email: req.body.email});
        console.log('data', data)
        if(!data){
            throw sendError("No user found", "No user found", 400);
        }
        const verifyPassword = await bcrypt.compare(req.body.password, data.password);
        console.log("verifyPassword", verifyPassword);
        if(!verifyPassword){
            throw sendError("Wrong credentials", "Wrong credentials", 401);
        }
        const token = jwt.sign({
            id: data._id,
            name: data.name,
            email: data.email,
            bio: data.bio
        }, env.SECRET_KEY, {expiresIn: '7d'});
        return res.status(200).json({
            success: true,
            message: "login successful",
            data: data,
            token: token
        });
    } catch (error) {
        console.log('error from loginUser user', error.message)
        throw sendError(error.message, error, 500);
    }
}

export const me = async (req, res) => {
    try {
        return res.status(200).json({
            success: true,
            message: "Get data",
            data: req.user
        });
    } catch (error) {
         console.log('error from me user', error.message)
        throw sendError(error.message, error, 500);
    }
}