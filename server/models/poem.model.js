import mongoose from 'mongoose';

const poemSchema = new mongoose.Schema(
    {
        userId: {
            type:String,
            required: true,
        },
        content: {
            type: String,
            required: true,
        },

        prompt: {
            type: String,
            required: true,
        },

        collaboratorId: {
            type:String,
            // required: true,
        },

        title: {
            type: String,
            required: true,
        },

        genres: {
            type: String,
            default: 'uncategorized',

        },
        slug: {
            type: String,
            required: true,
            unique: true,
        },

    }, { timestamps: true }

);

const Poem = mongoose.model('Poem', poemSchema);

export default Poem;