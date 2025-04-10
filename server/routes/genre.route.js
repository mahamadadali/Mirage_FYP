import express from 'express';
import { createGenre, getGenres, deleteGenre, getGenreGradient } from '../controllers/genre.controller.js';
import { verifyUser } from '../utils/verifyUser.js';

const router = express.Router();

router.post('/create', verifyUser, createGenre);
router.get('/getGenres', getGenres);
router.delete('/deleteGenre/:genreId', verifyUser, deleteGenre);
router.get('/genres', getGenreGradient);

export default router;
