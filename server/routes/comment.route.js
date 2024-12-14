import express from 'express';
import { verifyUser } from '../utils/verifyUser.js';
import { createComment, getPoemComments } from '../controllers/comment.controller.js';


const router = express.Router();



router.post('/create', verifyUser, createComment);
router.get('/getPoemComments/:poemId', getPoemComments);

export default router;