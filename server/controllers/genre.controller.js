import Genre from '../models/genre.model.js';
import { errorHandler } from '../utils/error.js';

export const createGenre = async (req, res, next) => {
    try {
        const { genre, description } = req.body;

        const existingGenre = await Genre.findOne({ genre });
        if (existingGenre) {
            return next(errorHandler(400, 'Genre already exists'));
        }

        const newGenre = new Genre({ genre, description });
        await newGenre.save();

        res.status(201).json(newGenre);
    } catch (error) {
        next(error);
    }
};

export const getGenres = async (req, res, next) => {
    try {
        const genres = await Genre.find().sort({ createdAt: -1 });
        res.status(200).json(genres);
    } catch (error) {
        next(error);
    }
};

export const deleteGenre = async (req, res, next) => {
    try {
        const genre = await Genre.findById(req.params.genreId);
        if (!genre) {
            return next(errorHandler(404, "Genre not found"));
        }

        await Genre.findByIdAndDelete(req.params.genreId);
        res.status(200).json({ message: "Genre deleted successfully" });
    } catch (error) {
        next(error);
    }
};
