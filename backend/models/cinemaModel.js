import mongoose from "mongoose";

const cinemaSchema = new mongoose.Schema({
  name: String,
  location: String,
  rooms: Number,
  phone: Number,
  logoUrl: String,
  openHours: {
    type: String,
    default: "8:00 - 23:00"
  }
});

export default mongoose.model('Cinema', cinemaSchema);
