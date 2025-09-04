import express from 'express';
import { getCinemas, getCinemaById, addCinema, updateCinema } from '../controllers/cinemaController.js';
import { upload } from '../middlewares/uploadMiddleware.js';

const router = express.Router();

router.get('/cinema', getCinemas);
router.get('/cinema/:id', getCinemaById)
router.post('/cinema', addCinema);
router.put('/cinema/:id', upload.single("logoUrl"), updateCinema);


export default router;
