import { errorHandler } from "../utils/error.js";
import Document from "../models/document.model.js";
import Notification from '../models/notification.model.js';  
import User from "../models/user.model.js";

export const createDocument = async (req, res, next) => {
    if (!req.user) {
        return next(errorHandler(403, "You are not authorized to create a document"));
    }


    if (!req.body.title || !req.body.content) {
        return next(errorHandler(400, "Title and content are required"));
    }

    const slug = req.body.title.split(' ').join('-').toLowerCase().replace(/[^a-zA-Z0-9-]/g, '');
    const collaboratorIds = req.body.collaboratorIds || [""];
    const newDocument = new Document({
        ...req.body, 
        slug,
        userId: req.user.id,
        collaboratorIds,
    });

    try {
        const savedDocument = await newDocument.save();
        res.status(201).json(savedDocument);
    } catch (error) {
       next(error); 
    }

};

// export const getDocuments = async (req, res, next) => {
//     try {
//         const {
//             userId,
//             collaboratorId,
//             genres,
//             slug,
//             documentId,
//             searchTerm,
//             order = 'desc',
//             startIndex = 0,
//             limit = 9,
//         } = req.query;

//         const sortDirection = order === 'asc' ? 1 : -1;

//         const query = {
//             $or: [
//                 { userId },
//                 { collaboratorIds: { $in: [collaboratorId] } }, // Handle collaboratorId as an array
//             ],
//             ...(genres && { genres }), // Fix genre query condition
//             ...(slug && { slug }),
//             ...(documentId && { _id: documentId }),
//             ...(searchTerm && {
//                 $or: [
//                     { title: { $regex: searchTerm, $options: 'i' } },
//                     { content: { $regex: searchTerm, $options: 'i' } },
//                 ],
//             }),
//         };

//         const documents = await Document.find(query)
//             .sort({ updatedAt: sortDirection })
//             .skip(parseInt(startIndex))
//             .limit(parseInt(limit));

//         const totalDocuments = await Document.countDocuments(query);

//         const oneMonthAgo = new Date();
//         oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);
//         const lastMonthDocuments = await Document.find({
//             createdAt: { $gte: oneMonthAgo },
//         });

//         res.status(200).json({
//             documents,
//             totalDocuments,
//             lastMonthDocuments,
//         });
//     } catch (error) {
//         next(error);
//     }
// };

export const deleteDocument = async (req, res, next) => {
    if (!req.user.isAdmin && req.user.id !== req.params.userId) {
        return next(errorHandler(403, "You are not Authorized to Delete this Document"));
    }

    try {
        await Document.findByIdAndDelete(req.params.documentId);
        res.status(200).json("Post has been Deleted");
    } catch (error) {
        next(error);
    }
};

export const updateDocument = async (req, res, next) => {
    if (!req.user || req.user.id !== req.params.userId) {
        return next(errorHandler(403, "You are not authorized to update this document"));
    }

    try {
        const updatedDocument = await Document.findByIdAndUpdate(req.params.documentId, {
            $set: {
                title: req.body.title,
                content: req.body.content,
                genres: req.body.genres,
                // You can also update collaboratorIds if needed
            },
        }, { new: true });

        res.status(200).json(updatedDocument);
    } catch (error) {
        next(error);
    }
};

// export const getDocumentsForCollaboration = async (req, res, next) => {
//     if (!req.user) {
//         return next(errorHandler(403, "You are not authorized"));
//     }

//     const { userId } = req.query;

//     try {
//         // Find documents where neither the userId nor collaboratorIds include the logged-in user
//         const documents = await Document.find({
//             $and: [
//                 { userId: { $ne: userId } },  // Exclude documents where userId is the logged-in user
//                 { collaboratorIds: { $ne: userId } },  // Exclude documents where the logged-in user is a collaborator
//             ],
//         }).select('_id title prompt userId updatedAt');

//         // Fetch the usernames for each document's userId
//         const documentsWithUsernames = await Promise.all(documents.map(async (document) => {
//             const user = await User.findById(document.userId).select('username');
//             return {
//                 ...document.toObject(),
//                 username: user.username,
//             };
//         }));

//         res.status(200).json(documentsWithUsernames);
//     } catch (error) {
//         next(error);
//     }
// };

export const getAllDocumentsForAdmin = async (req, res, next) => {
    if (!req.user.isAdmin) {
        return next(errorHandler(403, "UnAuthorized"));
    }

    try {
        const startIndex = parseInt(req.query.startIndex) || 0;
        const limit = parseInt(req.query.limit) || 9;
        const sortDirection = req.query.order === 'asc' ? 1 : -1;

        const documents = await Document.find()
            .sort({ updatedAt: sortDirection })
            .skip(startIndex)
            .limit(limit);

        const totalDocuments = await Document.countDocuments();

        const now = new Date();
        const oneMonthAgo = new Date(now.getFullYear(), now.getMonth() - 1, now.getDate());

        const lastMonthDocuments = await Document.countDocuments({
            createdAt: { $gte: oneMonthAgo },
        });

        res.status(200).json({
            documents,
            totalDocuments,
            lastMonthDocuments,
        });
    } catch (error) {
        next(error);
    }
};

export const getCollaborators = async (req, res, next) => {
    const { documentId } = req.params;

    try {
        const document = await Document.findById(documentId);

        if (!document) {
            return next(errorHandler(404, "Document not found"));
        }

        const collaborators = document.collaboratorId; // Array of collaborator user IDs
        const users = await User.find({ '_id': { $in: collaborators } });

        res.status(200).json({
            collaborators: users,
        });
    } catch (error) {
        next(error);
    }
};

export const removeCollaborator = async (req, res, next) => {
    const { documentId, collaboratorId } = req.params;

    try {
        const document = await Document.findById(documentId);

        if (!document) {
            return next(errorHandler(404, "Document not found"));
        }

        // Check if the collaborator is already in the document
        if (!document.collaboratorId.includes(collaboratorId)) {
            return next(errorHandler(400, "Collaborator not found in this document"));
        }

        // Remove the collaborator from the list
        document.collaboratorId = document.collaboratorId.filter(id => id !== collaboratorId);
        await document.save();

        res.status(200).json({
            message: "Collaborator removed successfully",
        });
    } catch (error) {
        next(error);
    }
};

// // Controller to add a user as a collaborator
// export const addCollaborator = async (req, res, next) => {
//     const { documentId, senderId } = req.params;
  
//     try {
//       const document = await Document.findById(documentId);
  
//       if (!document) {
//         return next(errorHandler(404, "Document not found"));
//       }
  
//       // Add senderId to collaboratorIds
//       if (document.collaboratorId.includes(senderId)) {
//         return res.status(400).json({ message: "User is already a collaborator" });
//       }
  
//       document.collaboratorId.push(senderId);
//       await document.save();
  
//       // Optional: Update notification status to mark it as read (collaboration request accepted)
//       await Notification.updateMany(
//         { doc: documentId, sender: senderId, isRead: false },
//         { $set: { isRead: true } }
//       );
  
//       const newCollaborator = await User.findById(senderId);
//       res.status(200).json({ message: "Collaborator added successfully", newCollaborator });
//     } catch (error) {
//       next(error);
//     }
//   };
  
export const addCollaborator = async (req, res, next) => {
    const { documentId, senderId } = req.params;
  
    try {
      const document = await Document.findById(documentId);
  
      if (!document) {
        return next(errorHandler(404, "Document not found"));
      }
  
      // Check if the user is already a collaborator
      if (document.collaboratorId.includes(senderId)) {
        // If user is already a collaborator, delete the notification
        console.log("User is already a collaborator. Attempting to delete notification...");
        
        const notificationDeleted = await Notification.findOneAndDelete({
          doc: documentId,
          sender: senderId,
          notification: 'access_request', // Ensure this is the correct type of notification
        });

        // Check if notification was deleted
        if (notificationDeleted) {
          console.log("Notification deleted successfully");
        } else {
          console.log("No notification found to delete");
        }

        // Respond with the "User is already a collaborator" message
        return res.status(400).json({ message: "User is already a collaborator" });
      }
  
      // Add senderId to collaboratorIds if not already a collaborator
      document.collaboratorId.push(senderId);
      await document.save();
  
      // Optional: Update notification status to mark it as read (collaboration request accepted)
      await Notification.updateMany(
        { doc: documentId, sender: senderId, isRead: false },
        { $set: { isRead: true } }
      );
  
      // Fetch the newly added collaborator's details
      const newCollaborator = await User.findById(senderId);
      res.status(200).json({ message: "Collaborator added successfully", newCollaborator });
    } catch (error) {
      console.error("Error in addCollaborator:", error);
      next(error);
    }
};

export const getDocuments = async (req, res, next) => {
    try {
        const {
            userId,
            collaboratorId,
            genres,
            slug,
            documentId,
            searchTerm,
            order = 'desc',
            startIndex = 0,
            limit = 9,
        } = req.query;

        const sortDirection = order === 'asc' ? 1 : -1;

        // Build query object
        const query = {
            ...(userId && { userId }), // Filter by userId if provided
            ...(collaboratorId && { collaboratorId: { $in: [collaboratorId] } }), // Filter by collaboratorId
            ...(genres && { genres }), // Filter by genres
            ...(slug && { slug }), // Filter by slug
            ...(documentId && { _id: documentId }), // Filter by documentId
            ...(searchTerm && {
                $or: [
                    { title: { $regex: searchTerm, $options: 'i' } }, // Case-insensitive search on title
                    { content: { $regex: searchTerm, $options: 'i' } }, // Case-insensitive search on content
                ],
            }),
        };

        // Fetch documents with pagination and sorting
        const documents = await Document.find(query)
            .sort({ updatedAt: sortDirection })
            .skip(parseInt(startIndex))
            .limit(parseInt(limit));

        // Count total documents for pagination
        const totalDocuments = await Document.countDocuments(query);

        // Fetch documents created within the last month
        const oneMonthAgo = new Date();
        oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);
        const lastMonthDocuments = await Document.find({
            createdAt: { $gte: oneMonthAgo },
        });

        res.status(200).json({
            documents,
            totalDocuments,
            lastMonthDocuments,
        });
    } catch (error) {
        next(error);
    }
};

export const getDocumentsForCollaboration = async (req, res, next) => {
    if (!req.user) {
        return next(errorHandler(403, "You are not authorized"));
    }

    const { userId } = req.query; // Logged-in user's ID

    try {
        // Find documents where the logged-in user is not the owner or collaborator
        const documents = await Document.find({
            $and: [
                { userId: { $ne: userId } }, // Exclude documents where the user is the owner
                { collaboratorId: { $ne: userId } }, // Exclude documents where the user is a collaborator
            ],
        }).select('_id title prompt userId updatedAt');

        // Fetch usernames for each document's owner
        const documentsWithUsernames = await Promise.all(
            documents.map(async (document) => {
                const user = await User.findById(document.userId).select('username');
                return {
                    ...document.toObject(),
                    username: user ? user.username : "Unknown User", // Handle cases where the user doesn't exist
                };
            })
        );

        res.status(200).json(documentsWithUsernames);
    } catch (error) {
        next(error);
    }
};
