import Help from '../models/help.model.js';

// Submit a complaint
export const submitComplaint = async (req, res, next) => {
  const { complaint } = req.body;
  const { username } = req.user;

  if (!complaint || complaint === "") {
    return res.status(400).json({ message: 'Complaint cannot be empty.' });
  }

  try {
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

// Get complaints for the logged-in user
export const getUserComplaints = async (req, res, next) => {
  const { email } = req.user; // Assuming req.user contains the authenticated user's email

  try {
    // Fetch complaints associated with the logged-in user's email
    const complaints = await Help.find({ email });

    // Check if complaints were found
    if (!complaints || complaints.length === 0) {
      return res.status(404).json({ message: 'No complaints found.' });
    }

    // Return the complaints
    res.status(200).json({ complaints });
  } catch (error) {
    console.error(error);
    // Pass the error to the next middleware for centralized error handling
    next(error);
  }
};

// Get all complaints (Admin)
export const getAllComplaints = async (req, res, next) => {
  try {
    const complaints = await Help.find();
    if (!complaints || complaints.length === 0) {
      return res.status(404).json({ message: 'No complaints found.' });
    }
    res.status(200).json({ complaints });
  } catch (error) {
    console.error(error);
    next(error);
  }
};

export const resolveComplaint = async (req, res, next) => {
  const { id } = req.params;  // Get the complaint ID from the route parameter

  try {
    const complaint = await Help.findById(id);  // Find the complaint by ID

    if (!complaint) {
      console.log(`Complaint with ID ${id} not found`);  // Log more info about the missing complaint
      return res.status(404).json({ message: 'Complaint not found.' });
    }

    complaint.status = 'resolved';  // Update the status to 'Resolved'
    await complaint.save();  // Save the updated complaint

    res.status(200).json({ message: 'Complaint resolved.', complaint });
  } catch (error) {
    console.error(error);
    next(error);
  }
};
