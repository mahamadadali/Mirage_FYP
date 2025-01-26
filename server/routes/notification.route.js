import express from 'express';
import { verifyUser  } from '../utils/verifyUser.js';
import {
    createNotification,
    getNotifications,
    deleteNotification,
    getAllNotifications,
    getNotificationCount,
    markNotificationsAsRead,
    getPendingRequests
} from '../controllers/notification.controller.js'; // Import the controller functions


const router = express.Router();


router.post('/createNotification', verifyUser, createNotification);
router.get('/count/:receiver', getNotificationCount);
router.get('/:receiver', verifyUser, getNotifications);
router.get('/all/:receiver', verifyUser, getAllNotifications);
router.patch('/markAsRead/:receiver', markNotificationsAsRead);
router.delete('/:id', verifyUser, deleteNotification);
router.get('/getPendingRequests/:documentId', getPendingRequests);
export default router;
