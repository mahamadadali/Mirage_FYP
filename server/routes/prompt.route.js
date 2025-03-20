import express from "express";
import { getPrompts, createPrompt, deletePrompt } from "../controllers/prompt.controller.js";
import { verifyUser } from "../utils/verifyUser.js";

const router = express.Router();

router.get("/", getPrompts);
router.post("/create", createPrompt);
router.delete("/:id", verifyUser, deletePrompt);

export default router;
