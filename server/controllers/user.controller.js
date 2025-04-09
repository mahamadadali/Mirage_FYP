import { errorHandler } from "../utils/error.js";
import User from "../models/user.model.js";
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
  
import FriendRequest from "../models/friendRequest.model.js";

export const getNonAdminUsers = async (req, res, next) => {
    try {
        const currentUserId = req.user.id; // Get the logged-in user ID

        // Get all users except admins and the current user
        let users = await User.find(
            { isAdmin: false, _id: { $ne: currentUserId } }, // Exclude admin and self
            "-password" // Exclude password field
        );

        // Find pending friend requests sent by the current user
        const sentRequests = await FriendRequest.find({
            senderId: currentUserId,
            status: "pending",
        }).select("receiverId");

        // Extract receiver IDs from sent requests
        const sentRequestIds = sentRequests.map((req) => req.receiverId.toString());

        // Remove users who already have a pending friend request
        users = users.filter((user) => !sentRequestIds.includes(user._id.toString()));

        res.status(200).json({ users });
    } catch (error) {
        next(error);
    }
};


