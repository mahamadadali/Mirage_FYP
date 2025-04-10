import express from "express";
import { test, updateUser, deleteUser, signOut, getUserRecommendations, getUsers, getUser, updatePreferences } from "../controllers/user.controller.js"; 
import { verifyUser } from "../utils/verifyUser.js";

const router = express.Router();

router.get("/test", test);
router.put("/update/:userId", verifyUser, updateUser); 
router.delete("/delete/:userId", verifyUser, deleteUser);
router.post("/signout", signOut);
router.get('/recommendations', verifyUser, getUserRecommendations);
//router.get("/getNonAdminUsers", verifyUser, getNonAdminUsers);
router.get("/getusers", verifyUser, getUsers);
router.get("/:userId", getUser);
router.put("/update-preferences", updatePreferences);

export default router;