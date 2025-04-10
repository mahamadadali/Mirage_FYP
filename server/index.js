import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import { Server } from "socket.io";
import cors from "cors";
import session from "express-session";
import cookieParser from "cookie-parser";
import http from "http";
import passport from "passport";
import passportConfig from "./config/passport-config.js";
import friendRequestRoutes from "./routes/friendRequest.route.js"; 
import userRoutes from "./routes/user.route.js";
import authRoutes from "./routes/auth.route.js";
import helpRoutes from "./routes/help.route.js";
import poemRoutes from "./routes/poem.route.js";
import documentRoutes from "./routes/document.route.js";
import upvoteRoutes from "./routes/upvote.route.js";
import commentRoutes from "./routes/comment.route.js";
import notificationRoutes from "./routes/notification.route.js";
import genreRoutes from "./routes/genre.route.js";
import Document from "./models/document.model.js";
import promptRoutes from "./routes/prompt.route.js";
import friendsRoutes from "./routes/friends.route.js";

import FriendRequest from "./models/friendRequest.model.js";
import recommendationRoutes from "./routes/recommendation.route.js";

dotenv.config();

// Connect to MongoDB
mongoose.connect(process.env.MONGO)
  .then(() => console.log("MongoDB is Connected!"))
  .catch((err) => console.log(err));

const app = express();
const server = http.createServer(app);

// Initialize Socket.io with HTTP server
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    credentials: true,   
    methods: ["GET", "POST", "PUT", "DELETE"],
  },
});


const defaultValue = "";

// Socket.io event handling
io.on("connection", (socket) => {
  console.log("New client connected");

  socket.on("get-document", async (documentId) => {
    try {
      const document = await findOrCreateDocument(documentId);
      socket.join(documentId);
      socket.emit("load-document", document.data);

      socket.on("send-changes", (delta) => {
        console.log(delta);
        socket.broadcast.to(documentId).emit("receive-changes", delta);
      });

      socket.on("save-document", async (data) => {
        await Document.findByIdAndUpdate(documentId, { data });
      });
    } catch (error) {
      console.error("Error handling document:", error.message);
    }
  });

  socket.on("disconnect", () => {
    console.log("Client disconnected");
  });
});

async function findOrCreateDocument(id) {
  if (!id) return;

  try {
    let document = await Document.findById(id);
    if (!document) {
      document = await Document.create({ _id: id, content: defaultValue });
    }
    return document;
  } catch (error) {
    console.error("Error finding/creating document:", error.message);
    throw error;
  }
}

// Middleware
app.use(express.json());
// app.use(cors());
app.use(
  cors({
    origin: "http://localhost:5173", // Your frontend origin
    credentials: true, // Allow cookies and credentials
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"], // Allowed HTTP methods
  })
);

app.use(cookieParser());


// Session management (required for Passport.js)
app.use(
  session({
    secret: process.env.SESSION_SECRET || "N89df#2D$M~M*@bVdfq2!3lPaQ",
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false }, // Set to true if using HTTPS in production
  })
);

app.use(passport.initialize());
app.use(passport.session());

app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "http://localhost:5173"); // Allow your frontend origin
  res.header("Access-Control-Allow-Credentials", "true"); // Allow credentials
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE"); // Allow specific HTTP methods
  res.header("Access-Control-Allow-Headers", "Content-Type, Authorization"); // Allow necessary headers
  next();
});


// Routes
app.use("/api/friend", friendRequestRoutes);  
app.use("/api/friends", friendsRoutes);
app.use("/api/user", userRoutes);
app.use("/api/auth", authRoutes);
app.use("/login", authRoutes);
app.use("/api", helpRoutes);
app.use("/api/poem", poemRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/document", documentRoutes);
app.use("/api/upvote", upvoteRoutes);
app.use("/api/comment", commentRoutes);
app.use("/api/genres", genreRoutes);
app.use("/api/prompt", promptRoutes);
app.use("/api/friends", friendsRoutes);
app.use("/", friendRequestRoutes);
app.use("/api/recommendations", recommendationRoutes);
// app.use("/api/recommendations", recommendationRoutes);

// Test route
app.get("/", (req, res) => {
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

// Start the server
server.listen(3000, () => {
  console.log("Server is running on port 3000!");
});
