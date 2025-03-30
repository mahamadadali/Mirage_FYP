// import Poem from "../models/poem.model.js";
// import User from "../models/user.model.js"; // Import User model
// import { errorHandler } from "../utils/error.js";

// export const getRecommendedPoems = async (req, res, next) => {
//     try {
//         if (!req.user) {
//             return next(errorHandler(403, "You are not authorized to access recommendations"));
//         }

//         const userId = req.user.id;
//         console.log("User ID:", userId);

//         // Fetch user preferences from the User collection
//         const user = await User.findById(userId);
//         if (!user) {
//             return next(errorHandler(404, "User not found"));
//         }

//         const userGenres = user.preferences || []; // Default to empty array if not set
//         if (userGenres.length === 0) {
//             return res.status(200).json([]); // No preferences, return empty list
//         }

//         console.log("User Preferences:", userGenres);

//         // Fetch recommended poems based on user's preferred genres
//         const recommendedPoems = await Poem.find({
//             genres: { $in: userGenres.map(genre => new RegExp(`^${genre}$`, "i")) }, // Case-insensitive matching
//             // userId: { $ne: userId }, // Exclude user's own poems
//         })
//         .sort({ createdAt: -1 }) // Sort by latest
//         // .limit(5);

//         console.log("Recommended Poems:", recommendedPoems);
//         res.status(200).json(recommendedPoems);
//     } catch (error) {
//         next(error);
//     }
// };
import Poem from "../models/poem.model.js";
import User from "../models/user.model.js"; 
import { errorHandler } from "../utils/error.js";

export const getRecommendedPoems = async (req, res, next) => {
    try {
        if (!req.user) {
            return next(errorHandler(403, "You are not authorized to access recommendations"));
        }

        const userId = req.user.id;
        console.log("User ID:", userId);

        // Fetch user preferences
        const user = await User.findById(userId);
        if (!user) {
            return next(errorHandler(404, "User not found"));
        }

        const userGenres = user.preferences || []; // Default to empty array

        let recommendedPoems;

        if (userGenres.length > 0) {
            console.log("User Preferences:", userGenres);

            // Fetch poems matching preferred genres and sort by upvotes
            recommendedPoems = await Poem.find({
                genres: { $in: userGenres.map(genre => new RegExp(`^${genre}$`, "i")) },
                // userId: { $ne: userId }, // Exclude user's own poems
            })
            .sort({ upvotes: -1, createdAt: -1 }) // Sort by upvotes (highest first), then latest
            .limit(5);
        } else {
            // If no preferences, return the most upvoted poems globally
            recommendedPoems = await Poem.find({ userId: { $ne: userId } })
                .sort({ upvotes: -1, createdAt: -1 }) // Sort by upvotes first, then latest
                // .limit(5);
        }

        console.log("Recommended Poems:", recommendedPoems);
        res.status(200).json(recommendedPoems);
    } catch (error) {
        next(error);
    }
};
