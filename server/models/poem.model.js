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
            type: [String],
        },

        title: {
            type: String,
            required: true,
        },

        genres: {
            type: String,
            default: 'uncategorized',

        },
        tones: { 
            type: String ,
        },
        slug: {
            type: String,
            required: true,
            unique: true,
        },
        readingContexts: {
            type: [String], default: [] 
        }, // auto-detected
        stereotypeGroup: { 
            type: [String], 
            default: [] 
        },

    }, { timestamps: true }

);

const Poem = mongoose.model('Poem', poemSchema);

export default Poem;