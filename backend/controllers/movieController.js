import movieModel from "../models/movieModel.js";
import showtimeModel from "../models/showtimeModel.js"

export const getComingSoon = async (req, res) => {
  try {
    const now = new Date();
    const movies = await movieModel.find({ releaseDate: { $gt: now } });
    res.status(200).json(movies);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMovies = async (req, res) => {
    try {
        const { title, director, cast, genre } = req.query;

        let query = {};

        if (title) {
            query.title = { $regex: title, $options: "i" };
        }

        if (director) {
            query.director = { $regex: director, $options: "i" };
        }

        if (cast) {
            query.cast = { $regex: cast, $options: "i" };
        }

        if (genre) {
            query.genre = { $regex: genre, $options: "i" };
        }

        const data = await movieModel.find(query);
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getGenres = async (req, res) => {
    try {
        const data = await movieModel.distinct("genre");
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}
export const getMovieById = async (req, res) => {
    try {
        const data = await movieModel.findOne({ _id: req.params.id });
        if (!data) return res.status(404).json({ message: 'Movie not found' });
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

export const addMovie = async (req, res) => {
    try {
        const data = await new movieModel(req.body).save();
        res.status(201).json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

export const updateMovie = async (req, res) => {
    const { id } = req.params;
    const posterUrl = req.file ? `/public/upload/${req.file.filename}` : req.body.posterUrl;

    try {
        const updatedMovie = await movieModel.findByIdAndUpdate(
            id,
            { ...req.body, posterUrl },
            { new: true }
        );
        res.json(updatedMovie);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const searchMovie = async (req, res) => {
    try {
        const { title, genre, cinemaName, timeSlot } = req.query;

        let filter = {};

        // Nếu chọn khung giờ sáng/trưa/chiều/tối
        if (timeSlot) {
            const timeRanges = {
                morning: { start: "05:00", end: "11:59" },
                afternoon: { start: "12:00", end: "17:59" },
                evening: { start: "18:00", end: "23:59" }
            };

            const selectedRange = timeRanges[timeSlot.toLowerCase()];
            if (selectedRange) {
                const today = new Date();
                const startTime = new Date(today);
                const endTime = new Date(today);

                const [startHour, startMin] = selectedRange.start.split(":").map(Number);
                const [endHour, endMin] = selectedRange.end.split(":").map(Number);

                startTime.setHours(startHour, startMin, 0, 0);
                endTime.setHours(endHour, endMin, 59, 999);

                filter.startTime = { $gte: startTime, $lte: endTime };
            }
        }

        let query = showtimeModel.find(filter)
            .populate("movie", "_id title posterUrl genre duration")
            .populate("cinema", "_id name location phone logoUrl");

        let showtimes = await query;

        // Lọc thêm theo title, genre, cinemaName
        if (title) {
            showtimes = showtimes.filter(s =>
                s.movie?.title?.toLowerCase().includes(title.toLowerCase())
            );
        }

        if (genre) {
            showtimes = showtimes.filter(s =>
                s.movie?.genre?.some(g => g.toLowerCase().includes(genre.toLowerCase()))
            );
        }

        if (cinemaName) {
            showtimes = showtimes.filter(s =>
                s.cinema?.name?.toLowerCase().includes(cinemaName.toLowerCase())
            );
        }

        res.status(200).json(showtimes);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};