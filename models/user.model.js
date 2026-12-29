import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
    },
    bio: {
        type: String,
    },
    profileImage: {
        type: String
    },
    posts: {
        type: [mongoose.Schema.Types.ObjectId],
        ref: "posts"
    },
    follower: {
        type: [mongoose.Schema.Types.ObjectId],
        ref: "users"
    },
    following: {
        type: [mongoose.Schema.Types.ObjectId],
        ref: "users"
    }
},{
    timestamps: true
});

export const user = mongoose.model("users", userSchema);