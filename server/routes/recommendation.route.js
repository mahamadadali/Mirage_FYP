import express from "express";
import { verifyUser } from "../utils/verifyUser.js";
import { getRecommendedPoems, getRecommendations } from "../controllers/recommendation.controller.js";

const router = express.Router();

router.get("/recommended", verifyUser, getRecommendedPoems); //content
router.get('/:userId', getRecommendations);  //constraint

export default router;

