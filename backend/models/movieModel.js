import mongoose from "mongoose";

const movieSchema = new mongoose.Schema({
    title: String,
    description: String,
    director: String,
    cast: [String],
    genre: [String],
    duration: Number,
    releaseDate: Date,
    posterUrl: String,
    trailerUrl: String,
    isOnline: Boolean,
    rating: Number,
}, { timestamps: true })

export default mongoose.model('Movie', movieSchema);
