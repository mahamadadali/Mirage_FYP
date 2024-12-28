import mongoose from 'mongoose';

const documentSchema = new mongoose.Schema(
    {
        userId: {
            type:String,
            required: true,
        },
        content: {
            // type: String,
            type: Object,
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

const Document = mongoose.model('Document', documentSchema);

export default Document;