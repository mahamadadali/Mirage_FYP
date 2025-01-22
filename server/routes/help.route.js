// import express from 'express';
// import HelpRequest from '../models/help.model.js';  // Import the HelpRequest model
// import cors from 'cors';
// import { verifyUser  } from '../utils/verifyUser.js';;

// const app = express();

// // Middleware to parse JSON bodies
// app.use(express.json());

// // Configure CORS
// const corsOptions = {
//   origin: 'http://localhost:5173',  // Allow requests from the frontend
//   credentials: true,  // Allow cookies to be sent along with the request
// };

// app.use(cors(corsOptions));  // Apply CORS middleware

// // JWT Authentication Middleware to get the user from the token
// const authenticateJWT = (req, res, next) => {
//   const token = req.cookies.token;  // Assume token is stored in cookies

//   if (!token) {
//     return res.status(401).json({ success: false, message: 'Access denied. No token provided.' });
//   }

//   jwt.verify(token, process.env.JWT_SECRET, (err, user) => { // Use your JWT secret here
//     if (err) {
//       return res.status(403).json({ success: false, message: 'Invalid token.' });
//     }
//     req.user = user;  // Attach the user to the request object
//     next();  // Proceed to the next middleware/route handler
//   });
// };

// // Create a router
// const router = express.Router();

// // POST route to handle help requests
// router.post('/help/send-request', async (req, res) => {
//   const { email, message } = req.body;

//   // Check if email and message are provided
//   if (!email || !message) {
//     return res.status(400).json({ success: false, message: 'Email and message are required.' });
//   }

//   try {
//     // Create a new help request document
//     const newHelpRequest = new HelpRequest({
//       email,
//       message,
//     });

//     // Save the document to the database
//     await newHelpRequest.save();

//     // Respond with a success message
//     return res.status(200).json({ success: true, message: 'Help request sent successfully.' });
//   } catch (error) {
//     console.error(error);
//     return res.status(500).json({ success: false, message: 'Failed to send help request.' });
//   }
// });

// // GET route to fetch complaints of the currently logged-in user
// router.get('/help/user-complaints', verifyUser, async (req, res) => {
//   const { username } = req.user;  // Get the username of the currently logged-in user

//   try {
//     // Fetch all complaints from the database for this user
//     const complaints = await HelpRequest.find({ username });

//     if (!complaints || complaints.length === 0) {
//       return res.status(404).json({ success: false, message: 'No complaints found.' });
//     }

//     // Send the complaints as a response
//     res.status(200).json({ success: true, complaints });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ success: false, message: 'Failed to fetch complaints.' });
//   }
// });

// // GET route to fetch all complaints
// router.get('/help/get-all', async (req, res) => {
//   try {
//     // Fetch all complaints from the database
//     const complaints = await HelpRequest.find();

//     if (!complaints || complaints.length === 0) {
//       return res.status(404).json({ success: false, message: 'No complaints found.' });
//     }

//     // Send the complaints as a response
//     res.status(200).json({ success: true, complaints });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ success: false, message: 'Failed to fetch complaints.' });
//   }
// });


// export default router;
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
router.patch('/help/resolve/:id', verifyUser, resolveComplaint);

export default router;
