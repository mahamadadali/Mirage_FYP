import mongoose from 'mongoose';

// Define the schema for friend requests
const friendRequestSchema = new mongoose.Schema(
  {
    receiverId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User', 
      required: true,
    },
    senderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    
    status: {
      type: String,
      enum: ['pending', 'accepted', 'rejected'], // Possible statuses for the request
      default: 'pending', // Default status is pending
    },
    createdAt: {
      type: Date,
      default: Date.now, // Automatically set the creation time
    },
  },
  {
    timestamps: true, // Automatically add createdAt and updatedAt fields
  }
);

// Create and export the FriendRequest model
const FriendRequest = mongoose.model('FriendRequest', friendRequestSchema);

export default FriendRequest;