import express from 'express'; 
import { verifyUser  } from '../utils/verifyUser.js';
import { createDocument, deleteDocument, getDocumentsForCollaboration, getAllDocumentsForAdmin, getDocuments, updateDocument, getCollaborators, removeCollaborator, addCollaborator, getDocument } from '../controllers/document.controller.js'; 


const router = express.Router(); 


router.post('/create', verifyUser , createDocument);
router.get('/getdocuments', verifyUser, getDocuments); 
router.get('/getdocument/:userId/:collaboratorId', verifyUser, getDocument); 
router.delete('/deletedocument/:documentId/:userId', verifyUser, deleteDocument);
router.put('/updatedocument/:documentId/:userId', verifyUser, updateDocument);
router.get('/admin/getdocuments', verifyUser , getAllDocumentsForAdmin);
router.get("/getdocumentsforcollaboration", verifyUser, getDocumentsForCollaboration);

router.get('/getcollaborators/:documentId', getCollaborators);
router.delete('/removeCollaborator/:documentId/:collaboratorId', verifyUser, removeCollaborator);
router.post('/addCollaborator/:documentId/:senderId', addCollaborator);

export default router; 
