import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users"
    },
    caption: {
        type: String,
    },
    images: {
        type: [String]
    },
    likes: {
        type: [mongoose.Schema.Types.ObjectId],
        ref: "users"
    },
    commentCount: {
        type: Number
    }
},{
    timestamps: true
});

const commentSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'users'
    },
    post: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'posts'
    },
    text: {
        type: String,
    }
},{
    timeStamps: true
})

export const post = mongoose.model("posts", postSchema);
export const comment = mongoose.model("comments", commentSchema);