import FriendRequest from "../models/friendRequest.model.js"; // Adjust the import path as necessary
import Friends from "../models/friends.model.js"; // Import the Friends model to create friendships
import { errorHandler } from "../utils/error.js";

// Function to create a friend request
export const createFriendRequest = async (req, res, next) => {
    const { receiverId } = req.body; // Assuming you send receiverId in the request body
    const senderId = req.user.id; // Get the senderId from the authenticated user

    if (!receiverId) {
        return next(errorHandler(400, "Receiver ID is required"));
    }

    try {
        // Check if a request already exists
        const existingRequest = await FriendRequest.findOne({
            senderId,
            receiverId,
            status: 'pending'
        });

        if (existingRequest) {
            return next(errorHandler(400, "Friend request already sent"));
        }

        const friendRequest = new FriendRequest({
            senderId,
            receiverId,
        });

        await friendRequest.save();
        res.status(201).json({ message: "Friend request sent successfully", friendRequest });
    } catch (error) {
        next(error);
    }
};

// Function to accept a friend request
export const acceptFriendRequest = async (req, res, next) => {
    const { requestId } = req.body;

    console.log("🚀 Accept Friend Request Called - Request ID:", requestId);

    if (!requestId) {
        return next(errorHandler(400, "Request ID is required"));
    }

    try {
        const friendRequest = await FriendRequest.findById(requestId);
        console.log("📢 Friend Request Found:", friendRequest);

        if (!friendRequest) {
            return next(errorHandler(404, "Friend request not found"));
        }

        console.log("✅ Accepting Friend Request:", friendRequest);

        // ✅ Update status to "accepted" and KEEP IT IN DB
        friendRequest.status = "accepted";
        await friendRequest.save();
        console.log("✅ Status updated to accepted in DB");

        // ✅ Create a friendship
        const newFriendship = new Friends({
            senderId: friendRequest.senderId,
            receiverId: friendRequest.receiverId,
        });

        await newFriendship.save();
        console.log("✅ Friendship created:", newFriendship);

        // ❌ REMOVE THIS LINE (DO NOT DELETE REQUEST)
        // await FriendRequest.findByIdAndDelete(requestId);

        res.status(200).json({ 
            message: "Friend request accepted", 
            requestId 
        });
    } catch (error) {
        console.error("❌ Error accepting friend request:", error);
        next(error);
    }
};


// Function to reject a friend request
export const rejectFriendRequest = async (req, res, next) => {
    const { requestId } = req.body; // Assuming you send requestId in the request body

    if (!requestId) {
        return next(errorHandler(400, "Request ID is required"));
    }

    try {
        const friendRequest = await FriendRequest.findById(requestId);

        if (!friendRequest) {
            return next(errorHandler(404, "Friend request not found"));
        }

        // Update the request status to rejected
        friendRequest.status = 'rejected';
        await friendRequest.save();

        res.status(200).json({ message: "Friend request rejected", friendRequest });
    } catch (error) {
        next(error);
    }
};

export const sendFriendRequest = async (req, res, next) => {
    const { receiverId } = req.body;
    const senderId = req.user.id;

    if (!receiverId) {
        return next(errorHandler(400, "Receiver ID is required"));
    }

    try {
        // Check if request already exists
        const existingRequest = await FriendRequest.findOne({
            senderId,
            receiverId,
            status: "pending",
        });

        if (existingRequest) {
            return res.status(400).json({ message: "Friend request already sent!" });
        }

        const friendRequest = new FriendRequest({
            senderId,
            receiverId,
            status: "pending",
        });

        await friendRequest.save();
        res.status(201).json({ message: "Friend request sent successfully", friendRequest });
    } catch (error) {
        next(error);
    }
};



// Function to get all friend requests for a user
export const getFriendRequests = async (req, res, next) => {
    const userId = req.user.id; // Get the user ID from the authenticated user

    try {
        const requests = await FriendRequest.find({
            receiverId: userId,
            status: 'pending',
        }).populate('senderId', 'username'); // Populate the sender field

        res.status(200).json(requests);
    } catch (error) {
        next(error);
    }
};