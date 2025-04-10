// //  *******Preffered genres**
// import Poem from "../models/poem.model.js";
// import User from "../models/user.model.js"; 
// import { errorHandler } from "../utils/error.js";

// export const getRecommendedPoems = async (req, res, next) => {
//     try {
//         if (!req.user) {
//             return next(errorHandler(403, "You are not authorized to access recommendations"));
//         }

//         const userId = req.user.id;
//         console.log("User ID:", userId);

//         // Fetch user preferences
//         const user = await User.findById(userId);
//         if (!user) {
//             return next(errorHandler(404, "User not found"));
//         }

//         const userGenres = user.preferences || []; // Default to empty array

//         let recommendedPoems;

//         if (userGenres.length > 0) {
//             console.log("User Preferences:", userGenres);

//             // Fetch poems matching preferred genres and sort by upvotes
//             recommendedPoems = await Poem.find({
//                 genres: { $in: userGenres.map(genre => new RegExp(`^${genre}$`, "i")) },
//                 // userId: { $ne: userId }, // Exclude user's own poems
//             })
//             .sort({ upvotes: -1, createdAt: -1 }) // Sort by upvotes (highest first), then latest
//             .limit(5);
//         } else {
//             // If no preferences, return the most upvoted poems globally
//             recommendedPoems = await Poem.find({ userId: { $ne: userId } })
//                 .sort({ upvotes: -1, createdAt: -1 }) // Sort by upvotes first, then latest
//                 // .limit(5);
//         }

//         console.log("Recommended Poems:", recommendedPoems);
//         res.status(200).json(recommendedPoems);
//     } catch (error) {
//         next(error);
//     }
// };
// *** content based filtering***
// 
// import Poem from "../models/poem.model.js";
// import Upvote from "../models/upvote.model.js";
// import Friends from "../models/friends.model.js";
// import Prompt from "../models/prompt.model.js";
// import { errorHandler } from "../utils/error.js";

// export const getRecommendedPoems = async (req, res, next) => {
//     try {
//         const userId = req.user.id;

//         // console.log("Fetching data for user:", userId);

//         const [poems, upvotes, friendships, prompts] = await Promise.all([
//             Poem.find({}),
//             Upvote.find({}),
//             Friends.find({ $or: [{ senderId: userId }, { receiverId: userId }] }),
//             Prompt.find({})
//         ]);

//         // console.log("Poems count:", poems.length);
//         // console.log("Upvotes count:", upvotes.length);
//         // console.log("Friendships:", friendships);
//         // console.log("Prompts count:", prompts.length);


//         const friendIds = friendships.map(friend =>
//             friend.senderId.toString() === userId ? friend.receiverId.toString() : friend.senderId.toString()
//         );

//         const promptPoemIds = new Set(prompts.map(p => p.poemId ? p.poemId.toString() : null).filter(id => id !== null));

//         const friendUpvotedPoemIds = upvotes
//         .filter(upvote => {
//             const hasUser = upvote?.userId;
//             const hasPoem = upvote?.poemId;

//         const isFriend = hasUser && friendIds.includes(upvote.userId.toString());

//         if (!hasUser || !hasPoem) {
//             console.warn("⚠️ Invalid upvote missing userId or poemId:", upvote);
//             return false;
//         }

//         if (!isFriend) return false;

//         return true;
//     })
//     .map(upvote => {
//         try {
//             // return upvote.poemId.toString();
//             return upvote.poemId;
//         } catch (err) {
//             console.error("💥 Could not convert poemId to string for upvote:", upvote);
//             return null;
//         }
//     })
//     .filter(Boolean); // remove any nulls



//         upvotes.forEach(up => {
//             if (!up.userId || !up.poemId) {
//                 console.warn("Bad upvote data:", up);
//             }
//         });
        

//         const upvotesGrouped = {};
//         upvotes.forEach(upvote => {
//             const pid = upvote.poemId.toString();
//             if (!upvotesGrouped[pid]) upvotesGrouped[pid] = [];
//             upvotesGrouped[pid].push(upvote.userId.toString());
//         });

//         const scoredPoems = poems.map(poem => {
//             const pid = poem._id.toString();
//             const totalUpvotes = upvotesGrouped[pid]?.length || 0;

//             // const friendUpvoteCount = (upvotesGrouped[pid] || []).filter(uid => friendIds.includes(uid)).length;
//             const friendUpvoteCount = (upvotesGrouped[pid] || []).filter(uid => friendIds.includes(uid)).length;


//             const score = (
//                 totalUpvotes * 3.5 +
//                 friendUpvoteCount * 4 
//                 //+ (promptPoemIds.has(pid) ? 2.5 : 0)
//             );
            
//             return {
//                 ...poem._doc,
//                 score,
//                 isRecommended: true,
//             };
//         });

//         const sorted = scoredPoems.sort((a, b) => b.score - a.score);
//         res.status(200).json(sorted);
//     } catch (err) {
//         console.error("Error generating recommendations:", err);
//         next(errorHandler(500, "Failed to generate recommendations"));
//     }
// };
// Merge *******************************************************************************************************************
// import Poem from "../models/poem.model.js";
// import Upvote from "../models/upvote.model.js";
// import Friends from "../models/friends.model.js";
// import Prompt from "../models/prompt.model.js";
// import User from "../models/user.model.js";
// import { errorHandler } from "../utils/error.js";

// export const getRecommendedPoems = async (req, res, next) => {
//     try {
//         const userId = req.user.id;

//         const user = await User.findById(userId);
//         if (!user) {
//         return next(errorHandler(404, "User not found"));
// }
//         // console.log("Fetching data for user:", userId);

//         const [poems, upvotes, friendships, prompts] = await Promise.all([
//             Poem.find({}),
//             Upvote.find({}),
//             Friends.find({ $or: [{ senderId: userId }, { receiverId: userId }] }),
//             Prompt.find({})
//         ]);

//         // console.log("Poems count:", poems.length);
//         // console.log("Upvotes count:", upvotes.length);
//         // console.log("Friendships:", friendships);
//         // console.log("Prompts count:", prompts.length);

//         // const userGenres = user.preferences || [];

//         const userGenres = user.preferences || [];
//         // console.log("genres: "+user.preferences);
        
        
//         const friendIds = friendships.map(friend =>
//             friend.senderId.toString() === userId ? friend.receiverId.toString() : friend.senderId.toString()
//         );

//         const promptPoemIds = new Set(prompts.map(p => p.poemId ? p.poemId.toString() : null).filter(id => id !== null));

//         const friendUpvotedPoemIds = upvotes
//         .filter(upvote => {
//             const hasUser = upvote?.userId;
//             const hasPoem = upvote?.poemId;

//         const isFriend = hasUser && friendIds.includes(upvote.userId.toString());

//         if (!hasUser || !hasPoem) {
//             console.warn("⚠️ Invalid upvote missing userId or poemId:", upvote);
//             return false;
//         }

//         if (!isFriend) return false;

//         return true;
//     })
//     .map(upvote => {
//         try {
//             // return upvote.poemId.toString();
//             return upvote.poemId;
//         } catch (err) {
//             console.error("💥 Could not convert poemId to string for upvote:", upvote);
//             return null;
//         }
//     })
//     .filter(Boolean); // remove any nulls



//         upvotes.forEach(up => {
//             if (!up.userId || !up.poemId) {
//                 console.warn("Bad upvote data:", up);
//             }
//         });
        

//         const upvotesGrouped = {};
//         upvotes.forEach(upvote => {
//             const pid = upvote.poemId.toString();
//             if (!upvotesGrouped[pid]) upvotesGrouped[pid] = [];
//             upvotesGrouped[pid].push(upvote.userId.toString());
//         });

//         const scoredPoems = poems.map(poem => {
//             const pid = poem._id.toString();
//             const totalUpvotes = upvotesGrouped[pid]?.length || 0;
//             const friendUpvoteCount = (upvotesGrouped[pid] || []).filter(uid => friendIds.includes(uid)).length;
        
//             const poemGenresRaw = poem.genres || "";
//             const poemGenres = poemGenresRaw.split(",").map(g => g.trim().toLowerCase());
//             const userGenresLower = userGenres.map(g => g.trim().toLowerCase());

//             const matchesUserGenre = poemGenres.some(genre => userGenresLower.includes(genre));

        
//             let score = (
//                 totalUpvotes * 3.5 +
//                 friendUpvoteCount * 4
//             );
        
//             if (matchesUserGenre) {
//                 score += 5;
//             } else {
//                 score = 0;
//             }
        
//             return {
//                 ...poem._doc,
//                 score,
//                 isRecommended: score > 0,
//             };
//         });
        

//         const sorted = scoredPoems.sort((a, b) => b.score - a.score);
//         res.status(200).json(sorted);
//     } catch (err) {
//         console.error("Error generating recommendations:", err);
//         next(errorHandler(500, "Failed to generate recommendations"));
//     }
// };

// StereoTypeGroup *******************************************************************************************************
import User from '../models/user.model.js';
import Poem from '../models/poem.model.js';

export const getRecommendations = async (req, res) => {
  try {
    const userId = req.params.userId;

    // Step 1: Get user
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    // Step 2: Combine preferences, tonePreferences, readingContext into one group
    const userStereotypeGroup = [
      ...user.preferences,
      ...user.tonePreferences,
      ...user.readingContext,
    ];

    // Step 3: Find poems with matching stereotypeGroup
    let matchedPoems = await Poem.find({
      stereotypeGroup: { $in: userStereotypeGroup },
    });

    // Step 4: Score poems based on readingContext overlap
    matchedPoems = matchedPoems.map((poem) => {
      let score = 0;

      if (
        poem.readingContexts?.some((ctx) =>
          user.readingContext.includes(ctx)
        )
      ) {
        score += 1;
      }

      return { ...poem._doc, score };
    });

    // Step 5: Sort by score descending
    matchedPoems.sort((a, b) => b.score - a.score);

    // Step 6: Fallback if no matches
    if (matchedPoems.length === 0) {
      const fallbackPoems = await Poem.find({
        readingContexts: { $in: user.readingContext },
      });

      if (fallbackPoems.length === 0) {
        const latestPoems = await Poem.find()
          .sort({ createdAt: -1 })
          .limit(10);
        return res.status(200).json({ poems: latestPoems });
      }

      return res.status(200).json({ poems: fallbackPoems });
    }

    return res.status(200).json({ poems: matchedPoems });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server Error' });
  }
};
