import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { Server } from 'socket.io';
import cors from 'cors';  // Import CORS package
import userRoutes from './routes/user.route.js';
import authRoutes from './routes/auth.route.js';
import helpRoutes from './routes/help.route.js';
import poemRoutes from './routes/poem.route.js';
import upvoteRoutes from './routes/upvote.route.js'; 
import commentRoutes from './routes/comment.route.js';
import cookieParser from 'cookie-parser';
import { initializeCollaboration } from './utils/CollaborationHandler.js'; // Adjust path if necessary
import documentRoutes from './routes/document.route.js';
import http from 'http'; // Import the http module


dotenv.config();

// Connect to MongoDB
mongoose.connect(process.env.MONGO)
  .then(() => console.log('MongoDB is Connected!'))
  .catch(err => console.log(err));

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*', // Adjust origin as needed for your frontend
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
  },
});

app.use(express.json());
app.use(cors());
app.use(cookieParser());

// Routes
app.use("/api/user", userRoutes);
app.use("/api/auth", authRoutes);
app.use('/api', helpRoutes); 
app.use("/api/poem", poemRoutes);
app.use('/api/upvote', upvoteRoutes);
app.use('/api/comment', commentRoutes);


// Initialize CollaborationHandler
initializeCollaboration(io);

// Test route to check if server is running
app.get('/', (req, res) => {
    res.send("Hello from node API server!");
});

// Error handling middleware
app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal Server Error";
  res.status(statusCode).json({
    success: false,
    statusCode,
    message,
  });
});

// Start server on port 3000
server.listen(3000, () => {
  console.log("Server is running on port 3000!!");
});
