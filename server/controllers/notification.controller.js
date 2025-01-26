import Notification from '../models/notification.model.js'; 
import User from '../models/user.model.js'
import Document
 from '../models/document.model.js';
// Controller to create a new notification
export const createNotification = async (req, res) => {
    const { receiver, sender, doc, notification, message } = req.body;

    try {
        // Create a new notification document
        const newNotification = new Notification({
            receiver,
            sender,
            doc,
            notification,
            message
        });

        // Save the notification to the database
        await newNotification.save();

        // Respond with the created notification
        res.status(201).json({
            success: true,
            data: newNotification
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: 'Failed to create notification',
            error: error.message
        });
    }
};


// Controller to get notifications count for a specific receiver
export const getNotificationCount = async (req, res) => {
  const { receiver } = req.params;

  try {
    const count = await Notification.countDocuments({
      receiver,
      isRead: false, // Count only unread notifications
    });

    res.status(200).json({
      success: true,
      count,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch notification count',
      error: error.message,
    });
  }
};

// Controller to get all notifications for a specific receiver
export const getNotifications = async (req, res) => {
  const { receiver } = req.params;

  try {
    const notifications = await Notification.find({ receiver })
      .sort({ createdAt: -1 })
      .limit(3);

    res.status(200).json({
      success: true,
      data: notifications,
      message: `receiver: ${receiver}`
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch notifications',
      error: error.message,
    });
  }
};

// Controller to mark notifications as read
export const markNotificationsAsRead = async (req, res) => {
  const { receiver } = req.params;

  try {
    const updatedNotifications = await Notification.updateMany(
      { receiver, isRead: false },
      { $set: { isRead: true } }
    );

    res.status(200).json({
      success: true,
      updatedNotifications,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to mark notifications as read',
      error: error.message,
    });
  }
};

// Controller to delete a notification by its ID
export const deleteNotification = async (req, res) => {
  const { id } = req.params;

  try {
    const deletedNotification = await Notification.findByIdAndDelete(id);

    if (!deletedNotification) {
      return res.status(404).json({
        success: false,
        message: 'Notification not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Notification deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete notification',
      error: error.message,
    });
  }
};

// Controller to get all notifications for a specific receiver
export const getAllNotifications = async (req, res) => {
    const { receiver } = req.params;

    try {
        const notifications = await Notification.find({ receiver }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            data: notifications
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch all notifications',
            error: error.message
        });
    }
};


export const getPendingRequests = async (req, res) => {
  const { documentId } = req.params;

  try {
    // Step 1: Fetch the document to get the list of collaborators
    const document = await Document.findById(documentId);
    if (!document) {
      return res.status(404).json({ success: false, message: 'Document not found' });
    }

    const collaborators = document.collaborators || []; // Assuming 'collaborators' is an array of user IDs

    // Log collaborators to verify the structure
    console.log('Collaborators:', collaborators);

    // Step 2: Fetch the notifications related to access requests
    const notifications = await Notification.find({
      doc: documentId,
      notification: 'access_request',
      isRead: false,
    });

    // Step 3: Use a Map to track unique users
    const uniqueRequestsMap = new Map();

    // Step 4: Iterate through notifications and filter out collaborators
    for (const notification of notifications) {
      // Log the sender ID for debugging
      console.log('Checking notification from sender:', notification.sender);

      // Step 4a: If the sender is already a collaborator, skip this notification
      if (collaborators.some(collaborator => collaborator.toString() === notification.sender.toString())) {
        console.log('Sender is already a collaborator, skipping:', notification.sender);
        continue;
      }

      // Step 4b: Skip if the user has already been added (avoiding duplicates)
      if (uniqueRequestsMap.has(notification.sender)) {
        console.log('Sender already processed, skipping:', notification.sender);
        continue;
      }

      // Step 4c: Mark the sender as processed (to avoid duplicates)
      uniqueRequestsMap.set(notification.sender, true);

      // Step 4d: Fetch the sender's details
      const sender = await User.findById(notification.sender).select('username');
      if (sender) {
        uniqueRequestsMap.set(notification.sender, sender.username); // Store sender info
      }
    }

    // Step 5: Convert the map to a list of requests with sender details
    const pendingRequests = Array.from(uniqueRequestsMap.entries())
      .filter(([id, username]) => id !== true)  // Exclude the `true` values
      .map(([id, username]) => ({ senderId: id, senderUsername: username }));

    // Step 6: If the document is being updated with a new collaborator, delete the notification
    if (req.body.addCollaboratorId) {
      const newCollaboratorId = req.body.addCollaboratorId;

      // Check if the new collaborator exists in the pending requests
      const notificationToDelete = await Notification.findOne({
        doc: documentId,
        sender: newCollaboratorId,
        notification: 'access_request',
      });

      // If the notification exists, delete it
      if (notificationToDelete) {
        await Notification.findByIdAndDelete(notificationToDelete._id);
        console.log(`Deleted notification for sender: ${newCollaboratorId}`);
        
        // Add the new collaborator to the document
        document.collaborators.push(newCollaboratorId);
        await document.save();
      }
    }

    // Step 7: Return the filtered pending requests
    res.status(200).json({ pendingRequests });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Failed to get pending requests',
      error: error.message,
    });
  }
};
