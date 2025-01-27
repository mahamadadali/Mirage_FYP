import express from 'express';
import { verifyUser } from '../utils/verifyUser.js';
import {
  submitComplaint,
  getUserComplaints,
  getAllComplaints,
  resolveComplaint,
} from '../controllers/help.controller.js';

const router = express.Router();

// Define routes for help requests
router.post('/send-request', verifyUser, submitComplaint);
router.get('/user-complaints', verifyUser, getUserComplaints);
router.get('/get-all', verifyUser, getAllComplaints);
router.patch('/help/resolve/:id', resolveComplaint);

export default router;
