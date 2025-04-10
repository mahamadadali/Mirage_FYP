import mongoose from 'mongoose';

const genreSchema = new mongoose.Schema(
    {
        genre: {
            type: String,
            default: 'uncategorized',
        },
        description: {
            type: String,
            required: true,
        },
        gradient: {
            type: String,
            required: true,
        },

    }, { timestamps: true }

);

const Genre = mongoose.model('Genre', genreSchema);

export default Genre;