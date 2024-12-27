import express from 'express';
import { verifyUser } from '../utils/verifyUser.js';
import {
    addUpvote,
    removeUpvote,
    getUpvoteCount,
    hasUpvoted,
  
} from '../controllers/upvote.controller.js';

const router = express.Router();

router.post('/add', verifyUser, addUpvote);
router.delete('/remove', verifyUser, removeUpvote);
router.get('/count/:poemId', getUpvoteCount);
router.get('/check/:poemId', verifyUser, hasUpvoted);

export default router;
