import DocModel from '../models/document.model.js';
import { errorHandler } from "../utils/error.js";
import mongoose from 'mongoose';

// Create a new document
export const createDocument = async (req, res) => {
  const { name, owner, collaborators, content } = req.body;

  if (!name) {
    return next(errorHandler(400, "Document name is required"));
  }

  try {
    const newDocument = new DocModel({
      name, 
      owner,
      collaborators: [],
      content,
    });

    await newDocument.save();
    res.status(201).json(newDocument);
  } catch (error) {
    return next(errorHandler(500, "Error creating document: " + error.message));
  }
};

// Fetch Documents
export const fetchDocuments = async (req, res) => {
  try {
    const documents = await DocModel.find(); // Fetch all documents from the database

    if (!documents.length) {
      // return res.status(404).json({ message: 'Documents not found' });
      return next(errorHandler(404, "Documents not found"));
    }

    res.status(200).json(documents); // Return the fetched documents
  } catch (error) {
    // res.status(500).json({ message: 'Error retrieving documents', error: error.message });
    return next(errorHandler(500, "Error retrieving document " + error.message));
  }
};

// Get documents by owner
export const getDocumentsByOwner = async (req, res) => {
  const { id } = req.params;

  try {
    // Validate the owner ID format
    if (!mongoose.Types.ObjectId.isValid(id)) {
      // return res.status(400).json({ message: 'Invalid owner ID format' });
      return next(errorHandler(400, "Invalid owner ID format"));
    }

    // Query for documents with the specified owner
    const documents = await DocModel.find({ owner: id })
      .populate('owner', 'name email') // Populate necessary fields for the owner
      .populate('collaborators', 'name email'); // Populate necessary fields for collaborators

    if (!documents || documents.length === 0) {
      // return res.status(404).json({ message: 'No documents found for the specified owner' });
      return next(errorHandler(404, "No documents found for the specified owner"));
    }

    res.status(200).json(documents);
  } catch (error) {
    // res.status(500).json({ message: 'Error retrieving documents', error: error.message });
    return next(errorHandler(500, "Error retrieving documents "+ error.message));
  }
};

// Get a document by Doc ID
export const getDocumentByDocId = async (req, res) => {
  const { id } = req.params;

  try {
    // Validate and cast the ID to a MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      // return res.status(400).json({ message: 'Invalid document ID format' });
      return next(errorHandler(400, "Invalid document ID format"));
    }

    const document = await DocModel.findById(id)
      .populate('owner', 'name email') // Populate only necessary fields for the owner
      .populate('collaborators', 'name email'); // Populate only necessary fields for collaborators

    if (!document) {
      return res.status(404).json({ message: 'Document not found' });
      return next(errorHandler(404, "Document not found"));
    }

    res.status(200).json(document);
  } catch (error) {
    // res.status(500).json({ message: 'Error retrieving document', error: error.message });
    return next(errorHandler(500, "Error retrieving document "+error.message));
  }
};

// Update a document's content
export const updateDocumentContent = async (req, res) => {
  const { id } = req.params;
  const { content } = req.body;

  if (!content) {
    // return res.status(400).json({ message: 'Content is required' });
    return next(errorHandler(400, "Content is required"));
  }

  try {
    const updatedDocument = await DocModel.findByIdAndUpdate(
      id,
      { content },
      { new: true, runValidators: true } // Ensure updated values are returned and validated
    );

    if (!updatedDocument) {
      // return res.status(404).json({ message: 'Document not found' });
      return next(errorHandler(404, "Document not found"));
    }
    res.status(200).json(updatedDocument);
  } catch (error) {
    // res.status(500).json({ message: 'Error updating document', error: error.message });
    return next(errorHandler(500, "Error updating document"));
  }
};

// Delete a document
export const deleteDocument = async (req, res) => {
  const { id } = req.params;

  try {
    const deletedDocument = await DocModel.findByIdAndDelete(id);

    if (!deletedDocument) {
      // return res.status(404).json({ message: 'Document not found' });
      return next(errorHandler(404, "Document not found"));
    }
    // res.status(200).json({ message: 'Document deleted successfully', id });
    return next(errorHandler(200, "Document deleted successfully"+newDocument.name));
  } catch (error) {
    // res.status(500).json({ message: 'Error deleting document', error: error.message });
    return next(errorHandler(500, "Error deleting document "+error.message));
  }
};

