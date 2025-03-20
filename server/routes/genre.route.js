import express from 'express';
import { createGenre, getGenres, deleteGenre } from '../controllers/genre.controller.js';
import { verifyUser } from '../utils/verifyUser.js';

const router = express.Router();

router.post('/create', verifyUser, createGenre);
router.get('/getGenres', getGenres);
router.delete('/deleteGenre/:genreId', verifyUser, deleteGenre);

export default router;
