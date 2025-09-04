import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema({
  booking: { type: mongoose.Schema.Types.ObjectId, ref: 'Booking' },
  orderId: String,
  amount: Number,
  method: { type: String, enum: ['credit', 'paypal', 'momo', 'zalopay'] },
  status: { type: String, enum: ['success', 'failed', 'pending'], default: 'pending' },
}, { timestamps: true });

export default mongoose.model('Payment', paymentSchema);
