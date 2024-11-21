import mongoose from 'mongoose';

// Define the schema for help requests
const helpRequestSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,  // Basic email validation
    },
    message: {
      type: String,
      required: true,
      minlength: 10,  // Ensure the message is not too short
    },
    createdAt: {
      type: Date,
      default: Date.now,  // Automatically set the creation time
    },
    status: {
      type: String,
      enum: ['pending', 'resolved'],
      default: 'pending',  // Set the initial status as 'pending'
    },
  },
  {
    timestamps: true,  // Automatically add createdAt and updatedAt fields
  }
);

// Create and export the HelpRequest model
const HelpRequest = mongoose.model('HelpRequest', helpRequestSchema);

export default HelpRequest;
