import Notification from '../models/notification.model.js'; 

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


// // Controller to get notifications for a specific receiver
// export const getNotifications = async (req, res) => {
//     const { receiver } = req.params;

//     try {
//         // Fetch the latest three notifications for the receiver
//         const notifications = await Notification.find({ receiver })
//             .sort({ createdAt: -1 }) // Sort by newest first
//             .limit(3);

//         res.status(200).json({
//             success: true,
//             data: notifications
//         });
//     } catch (error) {
//         console.error(error);
//         res.status(500).json({
//             success: false,
//             message: 'Failed to fetch notifications',
//             error: error.message
//         });
//     }
// };

// // Controller to get all notifications for a specific receiver
// export const getAllNotifications = async (req, res) => {
//     const { receiver } = req.params;

//     try {
//         const notifications = await Notification.find({ receiver }).sort({ createdAt: -1 });

//         res.status(200).json({
//             success: true,
//             data: notifications
//         });
//     } catch (error) {
//         console.error(error);
//         res.status(500).json({
//             success: false,
//             message: 'Failed to fetch all notifications',
//             error: error.message
//         });
//     }
// };

// // Controller to delete a notification by its ID
// export const deleteNotification = async (req, res) => {
//     const { id } = req.params;

//     try {
//         const deletedNotification = await Notification.findByIdAndDelete(id);

//         if (!deletedNotification) {
//             return res.status(404).json({
//                 success: false,
//                 message: 'Notification not found'
//             });
//         }

//         res.status(200).json({
//             success: true,
//             message: 'Notification deleted successfully'
//         });
//     } catch (error) {
//         console.error(error);
//         res.status(500).json({
//             success: false,
//             message: 'Failed to delete notification',
//             error: error.message
//         });
//     }
// };

