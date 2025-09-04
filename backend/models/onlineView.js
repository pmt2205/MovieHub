import mongoose from "mongoose";

const onlineViewSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  movie: { type: mongoose.Schema.Types.ObjectId, ref: 'Movie' },
  timestamp: Date,
  durationWatched: Number, // phút
});

export default mongoose.model('OnlineView', onlineViewSchema);
