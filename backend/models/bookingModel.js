import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  showtime: { type: mongoose.Schema.Types.ObjectId, ref: 'Showtime' },
  seats: [String],
  totalPrice: Number,
  status: {
    type: String,
    enum: ['booked', 'cancelled', 'paid'],
    default: 'booked',
  },
}, { timestamps: true });

export default mongoose.model('Booking', bookingSchema);
