import DocModel from '../models/document.model.js';

// Create a new document
export const createDocument = async (req, res) => {
  const { name, owner, collaborators, content } = req.body;

  if (!name) {
    return res.status(400).json({ message: 'Document name is required' });
  }

  try {
    const newDocument = new DocModel({
      name, 
      owner,
      collaborators,
      content,
    });

    await newDocument.save();
    res.status(201).json(newDocument);
  } catch (error) {
    res.status(500).json({ message: 'Error creating document', error: error.message });
  }
};

// Fetch Documents
export const fetchDocuments = async (req, res) => {
  try {
    const documents = await DocModel.find(); // Fetch all documents from the database

    if (!documents.length) {
      return res.status(404).json({ message: 'Documents not found' });
    }

    res.status(200).json(documents); // Return the fetched documents
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving documents', error: error.message });
  }
};


// Get a document by ID
export const getDocumentById = async (req, res) => {
  const { id } = req.params;

  try {
    const document = await DocModel.findById(id)
      .populate('owner', 'name email') // Populate only necessary fields for the owner
      .populate('collaborators', 'name email'); // Populate only necessary fields for collaborators

    if (!document) {
      return res.status(404).json({ message: 'Document not found' });
    }
    res.status(200).json(document);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving document', error: error.message });
  }
};

// Update a document's content
export const updateDocumentContent = async (req, res) => {
  const { id } = req.params;
  const { content } = req.body;

  if (!content) {
    return res.status(400).json({ message: 'Content is required' });
  }

  try {
    const updatedDocument = await DocModel.findByIdAndUpdate(
      id,
      { content },
      { new: true, runValidators: true } // Ensure updated values are returned and validated
    );

    if (!updatedDocument) {
      return res.status(404).json({ message: 'Document not found' });
    }
    res.status(200).json(updatedDocument);
  } catch (error) {
    res.status(500).json({ message: 'Error updating document', error: error.message });
  }
};

// Delete a document
export const deleteDocument = async (req, res) => {
  const { id } = req.params;

  try {
    const deletedDocument = await DocModel.findByIdAndDelete(id);

    if (!deletedDocument) {
      return res.status(404).json({ message: 'Document not found' });
    }
    res.status(200).json({ message: 'Document deleted successfully', id });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting document', error: error.message });
  }
};

