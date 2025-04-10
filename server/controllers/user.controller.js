import { errorHandler } from "../utils/error.js";
import User from "../models/user.model.js";
import Poem from "../models/poem.model.js";
import FriendRequest from "../models/friendRequest.model.js";
import Friends from "../models/friends.model.js";
import { cosineSimilarity } from "../utils/cosineSimilarity.js";
import { buildVector } from "../utils/buildVector.js";
import bcrypt from "bcryptjs";

export const test = (req, res) => {
    res.json({ message: "Hello from Test API" });
};

export const updateUser = async (req, res, next) => {
    if (req.user.id !== req.params.userId) {
        return next(errorHandler(401, "Unauthorized"));
    }

    if (req.body.password) {
        if (req.body.password.length < 6) {
            return next(errorHandler(400, "Password must be 6 characters long"))
        }
        const salt = await bcrypt.genSalt(10);
        req.body.password = await bcrypt.hash(req.body.password, salt);
    }

    if (req.body.username) {
        if (req.body.username.length < 7 || req.body.username.length > 20) {
            return next(errorHandler(400, "Username must be between 7 and 20 characters long"))
        }

        if (req.body.username.includes(" ")) {
            return next(errorHandler(400, "Username cannot contain spaces"));
        }

        if (req.body.username !== req.body.username.toLowerCase()) {
            return next(errorHandler(400, "Username must be lowercase"));
        }

        if (!req.body.username.match(/^[a-zA-Z0-9]+$/)) {
            return next(errorHandler(400, "Username must contain only letters and numbers"));
        }


    }

    try {
        const updatedUser = await User.findByIdAndUpdate(
            req.params.userId, {
            $set: {
                username: req.body.username,
                email: req.body.email,
                password: req.body.password,
            },
        }, { new: true }
        );

        const { password, ...rest } = updatedUser._doc;

        res.status(200).json(rest);

    } catch (error) {
        next(error);
    }
};

export const deleteUser = async (req, res, next) => {
    if (!req.user.isAdmin && req.user.id !== req.params.userId) {
        return next(errorHandler(401, "Unauthorized"));
    }
    try {
        await User.findByIdAndDelete(req.params.userId);
        res.status(200).json('User has been deleted');

    } catch (error) {
        next(error);
    }

};

export const signOut = (req, res, next) => {
    try {
        res.clearCookie("access_token").status(200).json("User has been Signed out");
    } catch (error) {
        next(error);
    }
};


export const getUsers = async (req, res, next) => {
    if (!req.user.isAdmin) {
        return next(errorHandler(403, "UnAuthorized"));
    }

    try {

        const startIndex = parseInt(req.query.startIndex) || 0;
        const limit = parseInt(req.query.limit) || 9;
        const sortDirection = req.query.sort === 'asc' ? 1 : -1;

        const users = await User.find().sort({ createdAt: sortDirection }).skip(startIndex).limit(limit);

        const userswithoutPassword = users.map((user) => {
            const { password, ...rest } = user._doc;
            return rest;
        });

        const totalUsers = await User.countDocuments();

        const now = new Date();

        const oneMonthAgo = new Date(
            now.getFullYear(),
            now.getMonth() - 1,
            now.getDate(),
        );

        const lastMonthUsers = await User.countDocuments({
            createdAt: { $gte: oneMonthAgo },
        });

        res.status(200).json({
            users: userswithoutPassword,
            totalUsers,
            lastMonthUsers,
        });


    } catch (error) {
        next(error);
    }
};
export const getUser = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.userId);
        if(!user) {
            return next(errorHandler(404, "User not found"));
        }

        const { password, ...rest } = user._doc;

        res.status(200).json(rest);

    } catch (error) {
        next(error);
    }
};




// // Update user preferences
// export const updatePreferences = async (req, res) => {
//   try {
//     const { email, preferences } = req.body;

//     if (!email || !Array.isArray(preferences)) {
//       return res.status(400).json({ message: "Invalid input" });
//     }

//     const user = await User.findOneAndUpdate(
//       { email },
//       { preferences },
//       { new: true }
//     );

//     if (!user) return res.status(404).json({ message: "User not found" });

//     res.json({ message: "Preferences updated successfully", preferences: user.preferences });
//   } catch (error) {
//     console.error("Error updating preferences:", error); // Logging for debugging
//     res.status(500).json({ message: "Server error+ "+ preferences });
//   }
// };

export const updatePreferences = async (req, res) => {
    try {
      const { email, preferences, tonePreferences, readingContext } = req.body;
  
      if (
        !email ||
        !Array.isArray(preferences) ||
        !Array.isArray(tonePreferences) ||
        !Array.isArray(readingContext)
      ) {
        return res.status(400).json({ message: "Invalid input" });
      }
  
      const user = await User.findOneAndUpdate(
        { email },
        {
          preferences,
          tonePreferences,
          readingContext,
        },
        { new: true }
      );
  
      if (!user) return res.status(404).json({ message: "User not found" });
  
      res.json({
        message: "Preferences updated successfully",
        preferences: user.preferences,
        tonePreferences: user.tonePreferences,
        readingContext: user.readingContext,
      });
    } catch (error) {
      console.error("Error updating preferences:", error);
      res.status(500).json({ message: "Server error" });
    }
  };



  export const getUserRecommendations = async (req, res) => {
    try {
      const currentUserId = req.user.id;
      if (!currentUserId) {
        console.error("User ID missing from request");
        return res.status(401).json({ message: "Unauthorized: user ID missing" });
      }
  
      console.log("✅ Current User ID:", currentUserId);
  
      // 1. Fetch all poems by all users
      const allPoems = await Poem.find();
  
      // 2. Group poems by user
      const userToPoems = {};
      allPoems.forEach(poem => {
        if (!userToPoems[poem.userId]) userToPoems[poem.userId] = [];
        userToPoems[poem.userId].push(poem);
      });
  
      // 3. Fetch all users with preferences
      const allUsers = await User.find().select("_id username preferences tonePreferences readingContext");
  
      // 4. Get all unique values for genres, tones, contexts
      const allGenres = new Set();
      const allTones = new Set();
      const allContexts = new Set();
  
      allPoems.forEach(poem => {
        if (poem.genres) Array.isArray(poem.genres) ? poem.genres.forEach(g => allGenres.add(g)) : allGenres.add(poem.genres);
        if (poem.tones) Array.isArray(poem.tones) ? poem.tones.forEach(t => allTones.add(t)) : allTones.add(poem.tones);
        (poem.readingContexts || []).forEach(ctx => allContexts.add(ctx));
      });
  
      allUsers.forEach(user => {
        (user.preferences || []).forEach(g => allGenres.add(g));
        (user.tonePreferences || []).forEach(t => allTones.add(t));
        (user.readingContext || []).forEach(ctx => allContexts.add(ctx));
      });
  
      const genresList = Array.from(allGenres);
      const tonesList = Array.from(allTones);
      const contextsList = Array.from(allContexts);
  
      // 5. Create vectors for each user
      const userVectors = {};
      for (const user of allUsers) {
        const poems = userToPoems[user._id] || [];
  
        const genres = poems.length > 0
          ? poems.flatMap(p => Array.isArray(p.genres) ? p.genres : [p.genres])
          : user.preferences || [];
  
        const tones = poems.length > 0
          ? poems.flatMap(p => Array.isArray(p.tones) ? p.tones : [p.tones])
          : user.tonePreferences || [];
  
        const contexts = poems.length > 0
          ? poems.flatMap(p => p.readingContexts || [])
          : user.readingContext || [];
  
        const vector = [
          ...buildVector(genres, genresList),
          ...buildVector(tones, tonesList),
          ...buildVector(contexts, contextsList)
        ];
  
        userVectors[user._id.toString()] = vector;
      }
  
      const currentUserVector = userVectors[currentUserId];
      if (!currentUserVector) {
        console.log("No vector for current user.");
        return res.status(200).json([]);
      }
  
      // 6. Get current user's friends and pending requests (re-fetch after accepting a friend request)
      const currentUser = await User.findById(currentUserId).populate("friends");
      const friendIds = currentUser.friends.map(f => f._id.toString());
  
      console.log("Updated Friend IDs:", friendIds);
  
      // 7. Get pending friend requests for the current user (sent and received)
      const pendingRequestsSent = await FriendRequest.find({ senderId: currentUserId, status: "pending" }).select("receiverId");
      const pendingRequestsReceived = await FriendRequest.find({ receiverId: currentUserId, status: "pending" }).select("senderId");
  
      const pendingRequestIds = [
        ...pendingRequestsSent.map(req => req.receiverId.toString()),
        ...pendingRequestsReceived.map(req => req.senderId.toString())
      ];
  
      console.log("Pending Request IDs:", pendingRequestIds);
  
      // 8. Filter users: exclude friends and users with pending requests
      const filteredUserIds = new Set([...friendIds, ...pendingRequestIds]);
      console.log("Filtered User IDs (Excluding Friends and Pending Requests):", filteredUserIds);
  
      // 9. Find similar users
      const similarityThreshold = 0.5;
      const recommendations = [];
  
      for (const [userId, vector] of Object.entries(userVectors)) {
        if (userId === currentUserId || filteredUserIds.has(userId)) {
          console.log(`Skipping user ${userId} (Friend or Pending Request)`);
          continue; // Skip if the user is a friend or has a pending request
        }
  
        const similarity = cosineSimilarity(currentUserVector, vector);
        console.log(`Similarity between ${currentUserId} and ${userId}:`, similarity);
  
        if (similarity >= similarityThreshold) {
          const user = allUsers.find(u => u._id.toString() === userId);
          if (user) recommendations.push({ user, similarity });
        }
      }
  
      recommendations.sort((a, b) => b.similarity - a.similarity);
      res.status(200).json(recommendations.map(r => r.user));
    } catch (error) {
      console.error("Recommendation Error:", error);
      res.status(500).json({ message: "Failed to generate recommendations." });
    }
  };
  
  
// import FriendRequest from "../models/friendRequest.model.js";

// export const getNonAdminUsers = async (req, res, next) => {
   // try {
     //   const currentUserId = req.user.id; // Get the logged-in user ID

        // Get all users except admins and the current user
       // let users = await User.find(
         //   { isAdmin: false, _id: { $ne: currentUserId } }, // Exclude admin and self
           // "-password" // Exclude password field
        //);

        // Find pending friend requests sent by the current user
        //const sentRequests = await FriendRequest.find({
          //  senderId: currentUserId,
            //status: "pending",
        //}).select("receiverId");

        // Extract receiver IDs from sent requests
       // const sentRequestIds = sentRequests.map((req) => req.receiverId.toString());

        // Remove users who already have a pending friend request
        //users = users.filter((user) => !sentRequestIds.includes(user._id.toString()));

        //res.status(200).json({ users });
    //} catch (error) {
      //  next(error);
   // }
//};


