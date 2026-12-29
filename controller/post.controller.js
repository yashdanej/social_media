import mongoose from "mongoose";
import { comment, post } from "../models/post.model.js";
import { user } from "../models/user.model.js";
import { sendError } from "../utils/globalErrorHandler.js";

export const postpost = async (req, res, next) => {
    let data = {
        user: req.user.id,
        ...req.body
    };
    console.log("datadata", data);
    
    let images = [];
    console.log("req.file", req.file);
    console.log("req.files", req.files);
    if(req.files){
        req.files.forEach(element => {
            console.log("element", element);
            images.push(`${req.protocol}://${req.get("host")}/uploads/${element.filename}`);
        });
        data = {...data, images};
    }
    const getUser = await user.findById(req.user.id);
    console.log("images", images);
    try {
        const postupload = await post.create(data);
        getUser.posts.push(postupload._id);
        await getUser.save();
        console.log("postupload", postupload);
        return res.status(200).json({
            success: true,
            message: "uploaded",
            postupload
        })
    } catch (error) {
        console.log("error from postpost", error.message);
        throw sendError(error.message, error, 500);
    }
}

export const likeOrNot = async (req, res, next) => {
    try {
        const getpost = await post.findById(req.params.id);
        let message = null
        if(getpost.likes.includes(req.user.id)){
            getpost.likes.pull(req.user.id);
            message = "Dislike";
        }else{
            getpost.likes.push(req.user.id);
            message = "Like";
        }
        await getpost.save();
        return res.status(200).json({
            success: true,
            message,
        })
    } catch (error) {
        console.log("error from postpost", error.message);
        throw sendError(error.message, error, 500);
    }
}

export const PostComment = async (req, res, next) => {
    try {
        const getpost = await post.findById(req.params.id);
        const commentpost = await comment.create({
            user: req.user.id,
            post: getpost._id,
            text: req.body.text
        });
        console.log("commentpost", commentpost);
        console.log("getpost.commentCount", getpost.commentCount);
        if(!getpost.commentCount){
            getpost.commentCount = 0;
        }
        getpost.commentCount += 1;
        await getpost.save();
        return res.status(200).json({
            success: true,
            message: "Comment added",
        })
    } catch (error) {
        console.log("error from postpost", error.message);
        throw sendError(error.message, error, 500);
    }
}

export const getAllPost = async (req, res, next) => {
    const page = req.body.page;
    const limit = req.body.limit;
    const skip = (page - 1) * limit;
    const textSearch = req.query.search;
    console.log("req.user.id", req.user.id);
    
    try {
        const getpost = await user.aggregate([
            {
                $match: {
                    follower: new mongoose.Types.ObjectId(req.user.id)
                }
            },
            {
                $lookup: {
                    from: "posts",
                    localField: "posts",
                    foreignField: "_id",
                    as: "posts"
                }
            },
            {
                $unwind: "$posts"
            },
            {
                $skip: skip
            },
            {
                $limit: limit
            },
            {
                $project: {
                    posts: 1
                }
            }
        ]);
        const total = getpost.countDocuments;
        console.log("total", total);
        return res.status(200).json({
            success: true,
            message: "All posts",
            getpost
        })
    } catch (error) {
        console.log("error from postpost", error.message);
        throw sendError(error.message, error, 500);
    }
}
