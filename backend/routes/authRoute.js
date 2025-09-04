import express from 'express';
import { register, login, logout, getCurrentUser, getProfile, updateProfile, getBookings, changePassword } from '../controllers/authController.js';
import { authenticateUser } from '../middlewares/authMiddleware.js';
import { upload } from '../middlewares/uploadMiddleware.js'; //

const router = express.Router();

router.post('/register', upload.single('avatar'), register);
router.post('/login', login);
router.post('/logout', logout);
router.get('/user', authenticateUser, getCurrentUser);
router.get("/profile", authenticateUser, getProfile);
router.put("/profile", authenticateUser, upload.single('avatar'), updateProfile);
router.put("/password", authenticateUser, changePassword);
router.get("/booking", authenticateUser, getBookings);

export default router;
