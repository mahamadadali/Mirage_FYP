import express from "express";
import { createFriend, getFriends } from "../controllers/friends.controller.js";
import { verifyUser  } from "../utils/verifyUser.js";

const router = express.Router();

// Route to create a friendship
router.post("/send", verifyUser , createFriend);

// Route to get all friendships for a user
router.get("/friends", verifyUser , getFriends);
 // Change this to match your fetch call

export default router;