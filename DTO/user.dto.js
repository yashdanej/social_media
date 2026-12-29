import Joi from "joi"

export const getUserProfileSchema = Joi.object({
    id: Joi.string().required()
});

export const updateUserProfileSchema = Joi.object({
    name: Joi.string().optional(),
    bio: Joi.string().optional(),
    profileImage: Joi.string().optional()
}).min(1)