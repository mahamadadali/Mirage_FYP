import express from 'express';
import {
  createDocument,
  getDocumentById,
  updateDocumentContent,
  deleteDocument,
} from '../controllers/document.controller.js';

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
router.get('/:id', async (req, res, next) => {
  try {
    await getDocumentById(req, res);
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
