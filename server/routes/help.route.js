import express from 'express';
import HelpRequest from '../models/help.model.js';  // Import the HelpRequest model
const router = express.Router();

// POST route to handle help requests
router.post('/help/send-request', async (req, res) => {
  const { email, message } = req.body;

  // Check if email and message are provided
  if (!email || !message) {
    return res.status(400).json({ success: false, message: 'Email and message are required.' });
  }

  try {
    // Create a new help request document
    const newHelpRequest = new HelpRequest({
      email,
      message,
    });

    // Save the document to the database
    await newHelpRequest.save();

    // Respond with a success message
    return res.status(200).json({ success: true, message: 'Help request sent successfully.' });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: 'Failed to send help request.' });
  }
});

export default router;
