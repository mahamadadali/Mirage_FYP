import mongoose from 'mongoose';

const upvoteSchema = new mongoose.Schema({
    poemId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Poem',
        required: true,
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    promptId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Prompt',
        required: false,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

const Upvote = mongoose.model('Upvote', upvoteSchema);

export default Upvote;
