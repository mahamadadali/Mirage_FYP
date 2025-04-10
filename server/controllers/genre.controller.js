import Genre from '../models/genre.model.js';
import { errorHandler } from '../utils/error.js';

export const createGenre = async (req, res, next) => {
    try {
        const { genre, description, gradient } = req.body;

        const existingGenre = await Genre.findOne({ genre });
        if (existingGenre) {
            return next(errorHandler(400, 'Genre already exists'));
        }

        const newGenre = new Genre({ genre, description, gradient });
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

// Controller to get the gradient for a specific genre
export const getGenreGradient = async (req, res) => {
    try {
        const genre = req.query.genre;  // Get genre from query
        if (!genre) {
            return res.status(400).json({ error: "Genre is required" });
        }

        const genreData = await Genre.findOne({ genre });
        if (!genreData) {
            return res.status(404).json({ error: "Genre not found" }); // This helps avoid the 500 error
        }

        res.status(200).json(genreData); // Return genre data including gradient
    } catch (error) {
        console.error("Error fetching genre gradient:", error); // Log the error for debugging
        res.status(500).json({ error: "Server error" });
    }
};




