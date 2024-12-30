import express from 'express';
import { verifyUser  } from '../utils/verifyUser.js';
import {
    createNotification,
    getNotifications,
    deleteNotification,
    getAllNotifications
} from '../controllers/notification.controller.js'; // Import the controller functions


const router = express.Router();

// Route to create a new notification
router.post('/createNotification', verifyUser, createNotification);

// Route to get all notifications for a specific receiver
router.get('/:reciever', verifyUser, getNotifications);
router.get('/all/:receiver', verifyUser, getAllNotifications);


// Route to delete a notification by its ID
router.delete('/:id', verifyUser, deleteNotification);

export default router;
