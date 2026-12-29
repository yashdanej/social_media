import express from 'express';
import { validation } from '../utils/validation.js';
import { auth } from '../utils/auth.js';
import { FollowUser, getFollowersUsers, getFollowingUsers, getUserProfile, UnfollowUser, updateUserProfile } from '../controller/user.controller.js';
import { getUserProfileSchema, updateUserProfileSchema } from '../DTO/user.dto.js';
import upload from '../utils/upload.js';
const router = express.Router();

router
    .get('/:id', auth, validation(getUserProfileSchema, 'params'), getUserProfile)
    .patch('/profile', upload.single("profileImage"), auth, updateUserProfile)
    .patch('/follow/:id', auth, FollowUser)
    .patch('/unfollow/:id', auth, UnfollowUser)
    .get('/:id/following', auth, getFollowingUsers)
    .get('/:id/follower', auth, getFollowersUsers)

export const usersRouter = router;