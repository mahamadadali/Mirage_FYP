import mongoose from 'mongoose';

const commentSchema = new mongoose.Schema(
    {
        content: {
            type: String,
            required: true,
        },
        poemId: {
            type: String,
            required: true,
        },
        userId: {
            type: String,
            required: true,
        },
        likes: {
            type: [String],
            default: [], 
        },
        numberOfLikes: {
            type: Number,
            default: 0,
        },

    },
    { timestamps: true }
);

const Comment = mongoose.model('Comment', commentSchema);

export default Comment;