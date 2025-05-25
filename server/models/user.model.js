import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            unique: true,
        },
        email: {
            type: String,
            unique: true,
        },
        password: {
            type: String,
        },
        googleId: {
            type: String,  
            unique: true,  
            sparse: true,  
        },
        isAdmin: {
            type: Boolean,
            default: false,
        },
        firstLogin: {
            type: Boolean, 
            default: true, 
        },
        preferences: {
            type: [String],
            default: [],
        },
        tonePreferences: {
            type: [String],
            default: [],
        },
        readingContext: {
            type: [String],
            default: [],
        },
        friends: [{
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",  
        }],
    
    },
    {
        timestamps: true,

    }


);


const user = mongoose.model("User", userSchema);

export default user;