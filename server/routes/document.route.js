import express from 'express'; 
import { verifyUser  } from '../utils/verifyUser.js';
import { createDocument, deleteDocument, getAllDocumentsForAdmin, getDocuments, updateDocument } from '../controllers/document.controller.js'; 



const router = express.Router(); 


router.post('/createdoc', verifyUser , createDocument);
router.get('/getdocuments', getDocuments); 
router.delete('/deletedocument/:documentId/:userId', verifyUser, deleteDocument);
router.put('/updatedocument/:documentId/:userId', verifyUser, updateDocument);
router.get('/admin/getdocuments', verifyUser , getAllDocumentsForAdmin);

export default router; 
