import express from 'express';
import { createShowtime, deleteShowtime, getSeat, getShowtimeById, getShowtimes, getShowtimesByCinema, getShowtimesByMovie, searchShowtimes, updateShowtime } from '../controllers/showtimeController.js';

const router = express.Router();


router.get('/showtime', getShowtimes)
router.get('/showtime/search', searchShowtimes)
router.get('/showtime/:id', getShowtimeById);
router.get('/showtime/movie/:movieId', getShowtimesByMovie);
router.get('/showtime/:id/seats', getSeat);
router.post('/showtime', createShowtime);
router.put('/showtime/:id', updateShowtime);
router.delete('/showtime/:id', deleteShowtime);
router.get('/showtime/cinema/:cinemaId', getShowtimesByCinema);




export default router;
