import express from 'express'; 
import { verifyUser  } from '../utils/verifyUser.js';
import { createPoem, deletePoem, getAllPoemsForAdmin, getPoems, updatePoem, getPoemsByGenre } from '../controllers/poem.controller.js'; 



const router = express.Router(); 


router.post('/create', verifyUser , createPoem);
router.get('/getpoems', getPoems); 
router.delete('/deletepoem/:poemId/:userId', verifyUser, deletePoem);
router.put('/updatepoem/:poemId/:userId', verifyUser, updatePoem);
router.get('/admin/getpoems', verifyUser , getAllPoemsForAdmin);
router.get('/genre/:genre', getPoemsByGenre);


export default router; 