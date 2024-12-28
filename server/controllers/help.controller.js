import Help from '../models/help.model.js';
import User from '../models/user.model.js';

export const submitComplaint = async (req, res, next) => {
  const { complaint } = req.body;
  const { username } = req.user;  // Get username from JWT payload

  if (!complaint || complaint === "") {
    return res.status(400).json({ message: 'Complaint cannot be empty.' });
  }

  try {
    // Create new complaint
    const newComplaint = new Help({ username, complaint });
    await newComplaint.save();

    res.status(201).json({
      message: 'Complaint submitted successfully!',
      complaint: newComplaint,
    });
  } catch (error) {
    console.error(error);
    next(error);
  }
};

// Fetch currentuser complaints
export const getUserComplaints = async (req, res, next) => {
  const { username } = req.user;

  try {
    const complaints = await Help.find({ username });
    res.status(200).json({ complaints });
  } catch (error) {
    console.error(error);
    next(error);
  }
};

// Fetch all complaints
export const getAllComplaints = async (req, res, next) => {
  try {
    const complaints = await Help.find(); 
    res.status(200).json({ complaints });
  } catch (error) {
    console.error(error);
    next(error);
  }
};
