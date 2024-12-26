import express from 'express';
import { verifyUser } from '../utils/verifyUser.js';
import { createComment, deleteComment, editComment, getComments, getPoemComments } from '../controllers/comment.controller.js';


const router = express.Router();



router.post('/create', verifyUser, createComment);
router.get('/getPoemComments/:poemId', getPoemComments);
router.put('/editComment/:commentId', verifyUser, editComment);
router.delete('/deleteComment/:commentId', verifyUser, deleteComment);
router.get('/getComments', verifyUser, getComments);

export default router;