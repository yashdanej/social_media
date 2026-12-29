import express from 'express';
import { loginUser, me, registerUser } from '../controller/auth.controller.js';
import { validation } from '../utils/validation.js';
import { loginSchema, registerSchema } from '../DTO/auth.dto.js';
import { auth } from '../utils/auth.js';
const router = express.Router();

router
    .post('/register', validation(registerSchema), registerUser)
    .post('/login', validation(loginSchema), loginUser)
    .get('/me', auth, me)

export const authRouter = router;