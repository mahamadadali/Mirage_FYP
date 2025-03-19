// import { errorHandler } from "../utils/error.js";
// import Prompt from "../models/prompt.model.js";

// // Create a new prompt
// export const createPrompt = async (req, res, next) => {
//     if (!req.user) {
//         return next(errorHandler(403, "You are not authorized to create a prompt"));
//     }

//     if (!req.body.prompt) {
//         return next(errorHandler(400, "Prompt text is required"));
//     }

//     const slug = req.body.prompt.split(' ').join('-').toLowerCase().replace(/[^a-zA-Z0-9-]/g, '');

//     const newPrompt = new Prompt({
//         ...req.body,
//         slug,
//         userId: req.user.id,
//         username: req.user.username,
//     });

//     try {
//         const savedPrompt = await newPrompt.save();
//         res.status(201).json(savedPrompt);
//     } catch (error) {
//         next(error);
//     }
// };

// // Get all prompts
// export const getPrompts = async (req, res, next) => {
//     try {
//         const startIndex = parseInt(req.query.startIndex) || 0;
//         const limit = parseInt(req.query.limit) || 9;
//         const sortDirection = req.query.order === 'asc' ? 1 : -1;

//         const prompts = await Prompt.find()
//             .sort({ createdAt: sortDirection })
//             .skip(startIndex)
//             .limit(limit);

//         const totalPrompts = await Prompt.countDocuments();

//         res.status(200).json({
//             prompts,
//             totalPrompts,
//         });
//     } catch (error) {
//         next(error);
//     }
// };

// // Delete a prompt
// export const deletePrompt = async (req, res, next) => {
//     if (!req.user.isAdmin && req.user.id !== req.params.userId) {
//         return next(errorHandler(403, "You are not authorized to delete this prompt"));
//     }

//     try {
//         const deletedPrompt = await Prompt.findByIdAndDelete(req.params.promptId);

//         if (!deletedPrompt) {
//             return next(errorHandler(404, "Prompt not found"));
//         }

//         res.status(200).json("Prompt has been deleted successfully");
//     } catch (error) {
//         next(error);
//     }
// };

// // Update a prompt
// export const updatePrompt = async (req, res, next) => {
//     if (!req.user || req.user.id !== req.params.userId) {
//         return next(errorHandler(403, "You are not authorized to update this prompt"));
//     }

//     try {
//         const updatedPrompt = await Prompt.findByIdAndUpdate(
//             req.params.promptId,
//             {
//                 $set: {
//                     prompt: req.body.prompt,
//                 },
//             },
//             { new: true }
//         );

//         if (!updatedPrompt) {
//             return next(errorHandler(404, "Prompt not found"));
//         }

//         res.status(200).json(updatedPrompt);
//     } catch (error) {
//         next(error);
//     }
// };

// // Get all prompts for admin
// export const getAllPromptsForAdmin = async (req, res, next) => {
//     if (!req.user.isAdmin) {
//         return next(errorHandler(403, "Unauthorized"));
//     }

//     try {
//         const startIndex = parseInt(req.query.startIndex) || 0;
//         const limit = parseInt(req.query.limit) || 9;
//         const sortDirection = req.query.order === 'asc' ? 1 : -1;

//         const prompts = await Prompt.find()
//             .sort({ createdAt: sortDirection })
//             .skip(startIndex)
//             .limit(limit);

//         const totalPrompts = await Prompt.countDocuments();

//         res.status(200).json({
//             prompts,
//             totalPrompts,
//         });
//     } catch (error) {
//         next(error);
//     }
// };
import Prompt from "../models/prompt.model.js";
import { v4 as uuidv4 } from "uuid";

// Fetch all prompts
export const getPrompts = async (req, res) => {
  try {
    const prompts = await Prompt.find();
    res.status(200).json(prompts);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch prompts." });
  }
};

// Create a new prompt
export const createPrompt = async (req, res) => {
  const { userId, username, prompt } = req.body;

  if (!prompt) {
    return res.status(400).json({ message: "Prompt cannot be empty." });
  }

  try {
    const newPrompt = new Prompt({
      userId,
      username,
      prompt,
      slug: uuidv4(),
    });

    await newPrompt.save();
    res.status(201).json(newPrompt);
  } catch (error) {
    res.status(500).json({ message: "Error creating prompt." });
  }
};

// Delete a prompt
export const deletePrompt = async (req, res) => {
  const { id } = req.params;

  try {
    const prompt = await Prompt.findByIdAndDelete(id);
    if (!prompt) {
      return res.status(404).json({ message: "Prompt not found." });
    }
    res.status(200).json({ message: "Prompt deleted successfully." });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete prompt." });
  }
};
