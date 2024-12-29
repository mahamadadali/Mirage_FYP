// import express from 'express';
// import mongoose from 'mongoose';
// import dotenv from 'dotenv';
// import { Server } from 'socket.io';
// import cors from 'cors';  
// import userRoutes from './routes/user.route.js';
// import authRoutes from './routes/auth.route.js';
// import helpRoutes from './routes/help.route.js';
// import poemRoutes from './routes/poem.route.js';
// import documentRoutes from './routes/document.route.js';
// import upvoteRoutes from './routes/upvote.route.js'; 
// import commentRoutes from './routes/comment.route.js';
// import cookieParser from 'cookie-parser';
// import Document from './models/document.model.js';
// // import { initializeCollaboration } from './utils/CollaborationHandler.js'; 
// import http from 'http'; 


// dotenv.config();

// // Connect to MongoDB
// mongoose.connect(process.env.MONGO)
//   .then(() => console.log('MongoDB is Connected!'))
//   .catch(err => console.log(err));

// const app = express();
// const server = http.createServer(app);
// // // const io = new Server(server, {
// // //   cors: {
// // //     origin: '*', // Adjust origin as needed for your frontend
// // //     methods: ['GET', 'POST', 'PUT', 'DELETE'],
// // //   },
// // // });

// // const io = require("socket.io")(3000, {
// //   cors: {
// //     origin: "http://localhost:5173",
// //     methods: ["GET", "POST"],
// //   },
// // })

// // const defaultValue = ""

// // io.on("connection", socket => {
// //   socket.on("get-document", async documentId => {
// //     const document = await findOrCreateDocument(documentId)
// //     socket.join(documentId)
// //     socket.emit("load-document", document.content)

// //     socket.on("send-changes", delta => {
// //       socket.broadcast.to(documentId).emit("receive-changes", delta)
// //     })

// //     socket.on("save-document", async content => {
// //       await Document.findByIdAndUpdate(documentId, { content })
// //     })
// //   })
// // })

// async function findOrCreateDocument(id) {
//   if (id == null) return

//   const document = await Document.findById(id)
//   if (document) return document
//   return await Document.create({ _id: id, content: defaultValue })
// }


// app.use(express.json());
// app.use(cors());
// app.use(cookieParser());

// // Routes
// app.use("/api/user", userRoutes);
// app.use("/api/auth", authRoutes);
// app.use('/api', helpRoutes); 
// app.use("/api/poem", poemRoutes);
// app.use("/api/document", documentRoutes);
// app.use('/api/upvote', upvoteRoutes);
// app.use('/api/comment', commentRoutes);


// // Initialize CollaborationHandler
// // initializeCollaboration(io);

// // Test route to check if server is running
// app.get('/', (req, res) => {
//     res.send("Hello from node API server!");
// });

// // Error handling middleware
// app.use((err, req, res, next) => {
//   const statusCode = err.statusCode || 500;
//   const message = err.message || "Internal Server Error";
//   res.status(statusCode).json({
//     success: false,
//     statusCode,
//     message,
//   });
// });

// // Start server on port 3000
// server.listen(3000, () => {
//   console.log("Server is running on port 3000!!");
// });


import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { Server } from 'socket.io';
import cors from 'cors';
import userRoutes from './routes/user.route.js';
import authRoutes from './routes/auth.route.js';
import helpRoutes from './routes/help.route.js';
import poemRoutes from './routes/poem.route.js';
import documentRoutes from './routes/document.route.js';
import upvoteRoutes from './routes/upvote.route.js';
import commentRoutes from './routes/comment.route.js';
import cookieParser from 'cookie-parser';
import Document from './models/document.model.js';
import http from 'http';

dotenv.config();

// Connect to MongoDB
mongoose.connect(process.env.MONGO)
  .then(() => console.log('MongoDB is Connected!'))
  .catch(err => console.log(err));

const app = express();
const server = http.createServer(app);

// Initialize Socket.io with HTTP server
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
  },
});

const defaultValue = "";

io.on("connection", (socket) => {
  console.log("New client connected");

  socket.on("get-document", async (documentId) => {
    try {
      const document = await findOrCreateDocument(documentId);
      socket.join(documentId);
      socket.emit("load-document", document.content);

      socket.on("send-changes", (delta) => {
        socket.broadcast.to(documentId).emit("receive-changes", delta);
      });

      socket.on("save-document", async (content) => {
        await Document.findByIdAndUpdate(documentId, { content });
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
app.use(cors());
app.use(cookieParser());

// Routes
app.use("/api/user", userRoutes);
app.use("/api/auth", authRoutes);
app.use('/api', helpRoutes);
app.use("/api/poem", poemRoutes);
app.use("/api/document", documentRoutes);
app.use('/api/upvote', upvoteRoutes);
app.use('/api/comment', commentRoutes);

// Test route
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

// Start the server
server.listen(3000, () => {
  console.log("Server is running on port 3000!");
});



































// faizan
// import express from 'express';
// import mongoose from 'mongoose';
// import dotenv from 'dotenv';
// import cors from 'cors';
// import userRoutes from './routes/user.route.js';
// import authRoutes from './routes/auth.route.js';
// import helpRoutes from './routes/help.route.js';
// import poemRoutes from './routes/poem.route.js';
// import documentRoutes from './routes/document.route.js';
// import upvoteRoutes from './routes/upvote.route.js';
// import commentRoutes from './routes/comment.route.js';
// import cookieParser from 'cookie-parser';
// import Document from './models/document.model.js';
// import http from 'http';
// import { Server } from 'socket.io';

// dotenv.config();

// // Connect to MongoDB
// mongoose.connect(process.env.MONGO)
//   .then(() => console.log('MongoDB is Connected!'))
//   .catch(err => console.log(err));

// const app = express();
// const server = http.createServer(app);

// // Use `import` syntax for Socket.IO
// const io = new Server(server, {
//   cors: {
//     origin: "http://localhost:5173", // Replace with your frontend URL if different
//     methods: ["GET", "POST"],
//   },
// });

// const defaultValue = "";

// io.on("connection", (socket) => {
//   socket.on("get-document", async (documentId) => {
//     const document = await findOrCreateDocument(documentId);
//     socket.join(documentId);
//     socket.emit("load-document", document.content);

//     socket.on("send-changes", (delta) => {
//       socket.broadcast.to(documentId).emit("receive-changes", delta);
//     });

//     socket.on("save-document", async (content) => {
//       await Document.findByIdAndUpdate(documentId, { content });
//     });
//   });
// });

// async function findOrCreateDocument(id) {
//   if (id == null) return;

//   const document = await Document.findById(id);
//   if (document) return document;
//   return await Document.create({ _id: id, content: defaultValue });
// }

// app.use(express.json());
// app.use(cors());
// app.use(cookieParser());

// // Routes
// app.use("/api/user", userRoutes);
// app.use("/api/auth", authRoutes);
// app.use('/api', helpRoutes);
// app.use("/api/poem", poemRoutes);
// app.use("/api/document", documentRoutes);
// app.use('/api/upvote', upvoteRoutes);
// app.use('/api/comment', commentRoutes);

// // Test route to check if server is running
// app.get('/', (req, res) => {
//   res.send("Hello from node API server!");
// });

// // Error handling middleware
// app.use((err, req, res, next) => {
//   const statusCode = err.statusCode || 500;
//   const message = err.message || "Internal Server Error";
//   res.status(statusCode).json({
//     success: false,
//     statusCode,
//     message,
//   });
// });

// // Start server on port 3000
// server.listen(3000, () => {
//   console.log("Server is running on port 3000!!");
// });
