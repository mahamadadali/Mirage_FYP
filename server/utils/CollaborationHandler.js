import Document from '../models/document.model.js';

let io;

export const initializeCollaboration = (server) => {
  io = server;

  io.on('connection', (socket) => {
    console.log('A user connected: ', socket.id);

    socket.on('joinDocument', async (docId) => {
      socket.join(docId);
      console.log(`User joined document room: ${docId}`);
      
      const document = await Document.findById(docId);
      if (document) {
        socket.emit('documentContent', document.content);
      }
    });

    socket.on('editDocument', async (docId, content) => {
      socket.to(docId).emit('documentContent', content);
      await Document.findByIdAndUpdate(docId, { content, updatedAt: new Date() });
    });

    socket.on('disconnect', () => {
      console.log('User disconnected');
    });
  });
};
