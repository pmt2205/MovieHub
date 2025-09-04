import express from 'express';
import { addMovie, getMovies, getMovieById, updateMovie, searchMovie, getGenres, getComingSoon } from '../controllers/movieController.js';
import { upload } from '../middlewares/uploadMiddleware.js';
import { authenticateUser } from '../middlewares/authMiddleware.js';
import { authorizeRoles } from '../middlewares/authRolesMiddleware.js';

const router = express.Router();

router.get('/movie/coming-soon', getComingSoon);
router.get('/movie', getMovies);
router.get('/movie/genres', getGenres);
router.get('/movie/:id', getMovieById);
router.post('/movie', authenticateUser, authorizeRoles('staff'), addMovie);
router.put('/movie/:id', upload.single("posterUrl"), updateMovie);
router.get('/movie/search', searchMovie)




export default router;
