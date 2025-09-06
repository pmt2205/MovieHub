import express from 'express';
import { cancelBooking, confirmBooking, getBooking, getBookingById, getBookingByUser, reserveSeats, updateBooking } from '../controllers/bookingController.js';

const router = express.Router();

router.get('/booking', getBooking);
router.get('/booking/:id', getBookingById)
router.get('/booking/user/:id', getBookingByUser)
router.post('/booking', reserveSeats);
router.put('/booking/:id', updateBooking);
router.put('/booking/:id/confirm', confirmBooking);
router.delete("/booking/:id/cancel", cancelBooking);




export default router;
