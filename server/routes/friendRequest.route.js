import express from "express";
import { 
    createFriendRequest, 
    acceptFriendRequest, 
    rejectFriendRequest,
    sendFriendRequest, 
    getFriendRequests 
} from "../controllers/friendRequest.controller.js"; 
import { verifyUser  } from "../utils/verifyUser.js";

const router = express.Router();

// Route to send a friend request
router.post("/requests/send", verifyUser , createFriendRequest);
router.post("/request/send", verifyUser, sendFriendRequest);

// Route to accept a friend request
router.post("/requests/accept", verifyUser , acceptFriendRequest);

// Route to reject a friend request
router.post("/requests/reject", verifyUser , rejectFriendRequest);

// Route to get all friend requests for a user
router.get("/requests", verifyUser , getFriendRequests);

export default router;