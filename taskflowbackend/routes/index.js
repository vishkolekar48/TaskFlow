import express from 'express';
import { addUser, deleteUser, getUser, getUserById, updateUser } from '../controllers/userController.js';

const router = express.Router();

router.post('/user',addUser)
router.get('/get-user',getUser)
router.put('/update-user/:id',updateUser)
router.get('/get-user-by-id/:id',getUserById)
router.delete('/delete-user/:id',deleteUser)

export default router;