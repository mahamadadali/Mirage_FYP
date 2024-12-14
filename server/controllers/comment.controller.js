import Comment from "../models/comment.model.js";
import { errorHandler } from "../utils/error.js";

export const createComment = async (req, res, next) => {
    try {
        const { content, poemId, userId } = req.body;

        if (userId !== req.user.id) {
            return next(errorHandler(403, "You are not authorized to comment"));
        }

        const newComment = new Comment({
            content,
            poemId,
            userId,
        });

        await newComment.save();

        res.status(200).json(newComment);


    } catch (error) {
        next(error);
    }
};

export const getPoemComments = async (req, res, next) => {
    try {
       const comments = await Comment.find({ poemId: req.params.poemId}).sort({
        createdAt: -1,
       });

       res.status(200).json(comments);

    } catch (error) {
        next(error);
    }
};