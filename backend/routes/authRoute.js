import express from 'express';
import { register, login, logout, getCurrentUser, getProfile, updateProfile, getBookings, changePassword, googleAuth, googleCallback } from '../controllers/authController.js';
import { authenticateUser } from '../middlewares/authMiddleware.js';
import { upload } from '../middlewares/uploadMiddleware.js';
import passport from 'passport';

const router = express.Router();

router.post('/register', upload.single('avatar'), register);
router.post('/login', login);
router.post('/logout', logout);
router.get('/user', authenticateUser, getCurrentUser);
router.get("/profile", authenticateUser, getProfile);
router.put("/profile", authenticateUser, upload.single('avatar'), updateProfile);
router.put("/password", authenticateUser, changePassword);
router.get("/booking", authenticateUser, getBookings);
router.get("/google", googleAuth);
router.get("/google/callback", passport.authenticate("google", { failureRedirect: "http://localhost:4000/login" }), googleCallback);

export default router;
