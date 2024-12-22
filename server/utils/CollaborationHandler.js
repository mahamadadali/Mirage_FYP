const socketio = require('socket.io');
const Document = require('../models/document.model');

// Initialize the socket.io server
let io;

const init = (server) => {
  io = socketio(server);
  
  io.on('connection', (socket) => {
    console.log('A user connected: ', socket.id);
    
    // Join a document room
    socket.on('joinDocument', async (docId) => {
      socket.join(docId);
      console.log(`User joined document room: ${docId}`);
      
      // Send the current document content to the user
      const document = await Document.findById(docId);
      if (document) {
        socket.emit('documentContent', document.content);
      }
    });

    // Handle real-time editing of the document
    socket.on('editDocument', async (docId, content) => {
      // Broadcast content change to all users in the document room
      socket.to(docId).emit('documentContent', content);

      // Optionally, save the updated content to the database
      await Document.findByIdAndUpdate(docId, { content, updatedAt: new Date() });
    });

    // Handle disconnection
    socket.on('disconnect', () => {
      console.log('User disconnected');
    });
  });
};

module.exports = { init };
