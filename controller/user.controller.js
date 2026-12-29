import { post } from "../models/post.model.js";
import { user } from "../models/user.model.js";
import { sendError } from "../utils/globalErrorHandler.js";

export const getUserProfile = async (req, res, next) => {
  console.log("req.params.id", req.params.id);
  try {
    const useProfile = await user.findById(req.user.id).populate("follower").populate("following").populate("posts").select("-password");
    return res.status(200).json({
      success: true,
      message: "got data",
      data: {
        useProfile,
      },
    });
  } catch (error) {
    console.log("error from getUserProfile", error.message);
    throw sendError(error.message, error, 500);
  }
};

export const updateUserProfile = async (req, res, next) => {
  try {
    console.log("req.user._id", req.user.id);
    console.log("req.file", req.file);
    let filePath = null;
    let data = req.body;
    if (req.file) {
        const filePath = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
        data.profileImage = filePath;
    }
    if(filePath){
            data = {
            ...req.body, profileImage: filePath
        }
    }
    const userdata = await user
      .findByIdAndUpdate(req.user.id, data, { new: true })
      .select("-password");
    console.log("userdata", userdata);
    return res.status(200).json({
        success: true,
        message: "updated",
        data: userdata
    })
  } catch (error) {
    console.log("error from updateUserProfile", error.message);
    throw sendError(error.message, error, 500);
  }
};


export const FollowUser = async (req, res) => {
    const id = req.params.id;
    const myId = req.user.id;
    try {
        const getUser = await user.findById(myId);
        const getAnotherUser = await user.findById(id);
        if(getUser.following.includes(id)){
            throw sendError("Already followed", "Already followed", 402);
        }else if(myId === id){
            throw sendError("You can not follow yourself", "You can not follow yourself", 400);
        }else{
            getUser.following.push(id);
            getAnotherUser.follower.push(myId);
        }
        await getUser.save();
        await getAnotherUser.save();
        return res.status(200).json({
            success: true,
            message: "Follow success",
        })
    } catch (error) {
        console.log("error from updateUserProfile", error.message);
        throw sendError(error.message, error, 500);
    }
}

export const UnfollowUser = async (req, res) => {
    const id = req.params.id;
    const myId = req.user.id;
    try {
        const getUser = await user.findById(myId);
        const getAnotherUser = await user.findById(id);
        if(!getUser.following.includes(id)){
            throw sendError("No user found in your following list", "No user found in your following list", 400);
        }else if(myId === id){
            throw sendError("You can not follow/unfollow yourself", "You can not follow/unfollow yourself", 400);
        }else{
            getUser.following.pull(id);
            getAnotherUser.follower.pull(myId);
        }
        await getUser.save();
        await getAnotherUser.save();
        return res.status(200).json({
            success: true,
            message: "UnFollow success",
        })
    } catch (error) {
        console.log("error from UnfollowUser", error.message);
        throw sendError(error.message, error, 500);
    }
}

export const getFollowingUsers = async (req, res) => {
    try {
        const getUserFollowing = await user.findById(req.params.id).populate({path: "following", select: "name email profileImage"}).select("following");
        return res.status(200).json({
            success: true,
            message: "got",
            data: getUserFollowing
        });
    } catch (error) {
        console.log("error from getFollowingUsers", error.message);
        throw sendError(error.message, error, 500);
    }
}

export const getFollowersUsers = async (req, res) => {
    try {
        const Followers = await user.findById(req.params.id).populate({path: "follower", select: "name email profileImage"}).select("follower");
        return res.status(200).json({
            success: true,
            message: "got",
            data: Followers
        });
    } catch (error) {
        console.log("error from Followers", error.message);
        throw sendError(error.message, error, 500);
    }
}