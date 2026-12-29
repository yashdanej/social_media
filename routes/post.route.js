import express from 'express';
import { validation } from '../utils/validation.js';
import upload from '../utils/upload.js';
import { getAllPost, likeOrNot, PostComment, postpost } from '../controller/post.controller.js';
import { postSchema } from '../DTO/post.dto.js';
import { auth } from '../utils/auth.js';
const router = express.Router();

router
    .post('/upload', auth, validation(postSchema), upload.array("images") , postpost)
    .get('/all/post', auth, getAllPost)
    .patch('/like_or_not/:id', auth, likeOrNot)
    .post('/comment/post/:id', auth, PostComment)

export const postRouter = router;