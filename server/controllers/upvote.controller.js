import Upvote from '../models/upvote.model.js';
import Poem from '../models/poem.model.js';
import { errorHandler } from '../utils/error.js';

// Add an upvote
export const addUpvote = async (req, res, next) => {
    const { poemId } = req.body;
    const userId = req.user.id;

    try {
        // Check if the user already upvoted
        const existingUpvote = await Upvote.findOne({ poemId, userId });
        if (existingUpvote) return res.status(400).json({ message: 'Already upvoted' });

        // Create a new upvote
        const newUpvote = new Upvote({ poemId, userId });
        await newUpvote.save();

        res.status(201).json({ message: 'Upvote added successfully' });
    } catch (error) {
        next(error);
    }
};

// Remove an upvote
export const removeUpvote = async (req, res, next) => {
    const { poemId } = req.body;
    const userId = req.user.id;

    try {
        const deletedUpvote = await Upvote.findOneAndDelete({ poemId, userId });
        if (!deletedUpvote) return res.status(404).json({ message: 'Upvote not found' });

        res.status(200).json({ message: 'Upvote removed successfully' });
    } catch (error) {
        next(error);
    }
};

// Get upvote count for a poem
export const getUpvoteCount = async (req, res, next) => {
    const { poemId } = req.params;

    try {
        const upvoteCount = await Upvote.countDocuments({ poemId });
        res.status(200).json({ upvoteCount });
    } catch (error) {
        next(error);
    }
};

// Check if a user has upvoted a poem
export const hasUpvoted = async (req, res, next) => {
    const { poemId } = req.params;
    const userId = req.user.id;

    try {
        const existingUpvote = await Upvote.findOne({ poemId, userId });
        res.status(200).json({ hasUpvoted: !!existingUpvote });
    } catch (error) {
        next(error);
    }
};
