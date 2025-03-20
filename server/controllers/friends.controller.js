import Friends from "../models/friends.model.js"; // Adjust the import path as necessary
import { errorHandler } from "../utils/error.js";

// Function to create a friendship
export const createFriend = async (req, res, next) => {
    const { receiverId } = req.body; // Assuming you send receiverId in the request body
    const senderId = req.user.id; // Get the senderId from the authenticated user

    if (!receiverId) {
        return next(errorHandler(400, "Receiver ID is required"));
    }

    try {
        const friend = new Friends({
            senderId,
            receiverId,
        });

        await friend.save();
        res.status(201).json({ message: "Friend request sent successfully", friend });
    } catch (error) {
        next(error);
    }
};



export const getFriends = async (req, res, next) => {
    try {
        console.log("🔍 Fetching friends for user:", req.user.id);

        const userId = req.user.id;

        const friendships = await Friends.find({
            $or: [{ senderId: userId }, { receiverId: userId }],
        })
        .populate("senderId", "username") 
        .populate("receiverId", "username");

        // Extract only the actual friend's username
        const friendsList = friendships.map(friend => {
            return {
                _id: friend._id,
                username: friend.senderId._id.toString() === userId ? friend.receiverId.username : friend.senderId.username
            };
        });

        console.log("📢 Friends List:", JSON.stringify(friendsList, null, 2));

        res.status(200).json(friendsList);
    } catch (error) {
        console.error("❌ Error fetching friends:", error);
        next(error);
    }
};
