// import User from '../models/user.model.js';
// import Poem from '../models/poem.model.js';
// import Comment from '../models/comment.model.js'; // Import Comment model

// export const getRecommendations = async (req, res) => {
//   try {
//     const userId = req.params.userId;

//     // Step 1: Get user
//     const user = await User.findById(userId);
//     if (!user) return res.status(404).json({ message: 'User not found' });

//     // Step 2: Combine preferences, tonePreferences, readingContext into one group
//     const userStereotypeGroup = [
//       ...user.preferences,
//       ...user.tonePreferences,
//       ...user.readingContext,
//     ];

//     // Step 3: Find poems with matching stereotypeGroup
//     let matchedPoems = await Poem.find({
//       stereotypeGroup: { $in: userStereotypeGroup },
//     })
//     .populate('userId', 'username')  // Populate user details for each poem
//     .exec();

//     // Step 4: Score poems based on readingContext overlap
//     matchedPoems = matchedPoems.map((poem) => {
//       let score = 0;

//       if (
//         poem.readingContexts?.some((ctx) =>
//           user.readingContext.includes(ctx)
//         )
//       ) {
//         score += 1;
//       }

//       return { ...poem._doc, score };
//     });

//     // Step 5: Fetch comments and include them in poem data
//     matchedPoems = await Promise.all(
//       matchedPoems.map(async (poem) => {
//         const comments = await Comment.find({ poemId: poem._id })
//           .populate('userId', 'username') // Populate commenter's username
//           .exec();

//         return { ...poem, comments };
//       })
//     );

//     // Step 6: Sort by score descending
//     matchedPoems.sort((a, b) => b.score - a.score);

//     // Step 7: Fallback if no matches
//     if (matchedPoems.length === 0) {
//       const fallbackPoems = await Poem.find({
//         readingContexts: { $in: user.readingContext },
//       })
//         .populate('userId', 'username') // Populate user details for fallback poems
//         .exec();

//       if (fallbackPoems.length === 0) {
//         const latestPoems = await Poem.find()
//           .sort({ createdAt: -1 })
//           .limit(10)
//           .populate('userId', 'username') // Populate user details for latest poems
//           .exec();
//         return res.status(200).json({ poems: latestPoems });
//       }

//       return res.status(200).json({ poems: fallbackPoems });
//     }

//     return res.status(200).json({ poems: matchedPoems });
//   } catch (err) {
//     console.error(err);
//     return res.status(500).json({ message: 'Server Error' });
//   }
// };
import User from '../models/user.model.js';
import Poem from '../models/poem.model.js';
import Comment from '../models/comment.model.js';

export const getRecommendations = async (req, res) => {
  try {
    const userId = req.params.userId;

    // Step 1: Get user
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    // Step 2: Combine preferences
    const userStereotypeGroup = [
      ...user.preferences,
      ...user.tonePreferences,
      ...user.readingContext,
    ];

    // Step 3: Find matching poems
    let matchedPoems = await Poem.find({
      stereotypeGroup: { $in: userStereotypeGroup },
    });

    // Step 4: Score and enrich poems
    matchedPoems = await Promise.all(
      matchedPoems.map(async (poem) => {
        let score = 0;

        if (
          poem.readingContexts?.some((ctx) =>
            user.readingContext.includes(ctx)
          )
        ) {
          score += 1;
        }

        const writer = await User.findById(poem.userId);
        const comments = await Comment.find({ poemId: poem._id });
        const commentCount = comments.length;

        return {
          ...poem.toObject(),
          writer: {
            username: writer?.username || 'Unknown',
          },
          commentCount,
        };
      })
    );

    // Step 5: Sort
    matchedPoems.sort((a, b) => b.score - a.score);

    // Step 6: Fallback
    if (matchedPoems.length === 0) {
      const fallbackPoems = await Poem.find({
        readingContexts: { $in: user.readingContext },
      });

      const enrichedFallbacks = await Promise.all(
        fallbackPoems.map(async (poem) => {
          const writer = await User.findById(poem.userId);
          const comments = await Comment.find({ poemId: poem._id });
          const commentCount = comments.length;

          return {
            ...poem.toObject(),
            writer: {
              username: writer?.username || 'Unknown',
            },
            commentCount,
          };
        })
      );

      if (enrichedFallbacks.length === 0) {
        const latestPoems = await Poem.find()
          .sort({ createdAt: -1 })
          .limit(10);

        const enrichedLatest = await Promise.all(
          latestPoems.map(async (poem) => {
            const writer = await User.findById(poem.userId);
            const comments = await Comment.find({ poemId: poem._id });
            const commentCount = comments.length;

            return {
              ...poem.toObject(),
              writer: {
                username: writer?.username || 'Unknown',
              },
              commentCount,
            };
          })
        );

        return res.status(200).json({ poems: enrichedLatest });
      }

      return res.status(200).json({ poems: enrichedFallbacks });
    }

    return res.status(200).json({ poems: matchedPoems });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server Error' });
  }
};
