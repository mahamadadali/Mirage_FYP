import mongoose from 'mongoose';

const promptSchema = new mongoose.Schema(
    {
        userId: {
            type: String,
            required: true,
        },
        username: {
            type: String,
            required: true,
        },
        prompt: {
            type: String,
            required: true,
        },
        slug: {
            type: String,
            required: true,
            unique: true,
        },
    }, 
    { timestamps: true }
);

const Prompt = mongoose.model('Prompt', promptSchema);

export default Prompt;
