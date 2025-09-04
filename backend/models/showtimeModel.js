import mongoose from "mongoose";

const showtimeSchema = new mongoose.Schema({
  movie: { type: mongoose.Schema.Types.ObjectId, ref: 'Movie' },
  cinema: { type: mongoose.Schema.Types.ObjectId, ref: 'Cinema' },
  room: Number,
  startTime: Date,
  price: Number,
  seats: [
    {
      seatNumber: { type: String, required: true },
      type: {
        type: String,
        enum: ['single', 'double', 'student'],
        required: true
      },
      price: { type: Number, required: true },
      isBooked: { type: Boolean, default: false },
    },
  ],
});

export default mongoose.model('Showtime', showtimeSchema);
