import express from 'express';
import {
  createDocument,
  getDocumentByDocId,
  getDocumentsByOwner,
  updateDocumentContent,
  deleteDocument,
  fetchDocuments,  // Ensure this is imported correctly
} from '../controllers/document.controller.js'; // Correct path

const router = express.Router();

/**
 * @route   POST /api/documents
 * @desc    Create a new document
 * @access  Public or Protected (adjust as needed)
 */
router.post('/', async (req, res, next) => {
  try {
    await createDocument(req, res);
  } catch (error) {
    next(error);
  }
});

/**
 * @route   GET /api/documents/:id
 * @desc    Get a document by ID
 * @access  Public or Protected (adjust as needed)
 */
router.get('/owner/:id', async (req, res, next) => {
  try {
    await getDocumentsByOwner(req, res);
  } catch (error) {
    next(error);
  }
});

/**
 * @route   GET /api/documents
 * @desc    Fetch Documents
 * @access  Public or Protected (adjust as needed)
 */
router.get('/', async (req, res, next) => {
  try {
    await fetchDocuments(req, res); // Call the fetchDocuments function
  } catch (error) {
    next(error);
  }
});

/**
 * @route   PUT /api/documents/:id
 * @desc    Update a document's content
 * @access  Public or Protected (adjust as needed)
 */
router.put('/:id', async (req, res, next) => {
  try {
    await updateDocumentContent(req, res);
  } catch (error) {
    next(error);
  }
});

/**
 * @route   DELETE /api/documents/:id
 * @desc    Delete a document
 * @access  Public or Protected (adjust as needed)
 */
router.delete('/:id', async (req, res, next) => {
  try {
    await deleteDocument(req, res);
  } catch (error) {
    next(error);
  }
});

export default router;
