import express from "express";
import { verifyUser } from "../utils/verifyUser.js";
import { getRecommendedPoems } from "../controllers/recommendation.controller.js";

const router = express.Router();

router.get("/recommended", verifyUser, getRecommendedPoems);

export default router;
