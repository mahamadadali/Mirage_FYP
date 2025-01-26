import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            // required: true,
            unique: true,
        },
        email: {
            type: String,
            // required: true,
            unique: true,
        },
        password: {
            type: String,
            // required: true,
        },
        googleId: {
            type: String,  // New field for Google OAuth
            unique: true,  // Ensure it's unique
            sparse: true,  // Only populated for users who sign in via Google
        },
        isAdmin: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true,

    }


);


const user = mongoose.model("User", userSchema);

export default user;