import showtimeModel from "../models/showtimeModel.js";

export const getShowtimes = async (req, res) => {
  try {
    const { title, genre, cinema, timeSlot } = req.query;

    // match conditions
    const movieMatch = {};
    if (title) movieMatch.title = { $regex: title, $options: "i" };
    if (genre) movieMatch.genre = { $regex: genre, $options: "i" };

    const cinemaMatch = {};
    if (cinema) cinemaMatch.name = { $regex: cinema, $options: "i" };

    // khung giờ
    let timeMatch = {};
    if (timeSlot) {
      const hourField = { $hour: "$startTime" };
      if (timeSlot === "morning") {
        timeMatch = { $expr: { $and: [{ $gte: [hourField, 6] }, { $lt: [hourField, 12] }] } };
      } else if (timeSlot === "afternoon") {
        timeMatch = { $expr: { $and: [{ $gte: [hourField, 12] }, { $lt: [hourField, 18] }] } };
      } else if (timeSlot === "evening") {
        timeMatch = { $expr: { $and: [{ $gte: [hourField, 18] }, { $lt: [hourField, 24] }] } };
      } else if (timeSlot === "night") {
        timeMatch = {
          $expr: {
            $or: [
              { $and: [{ $gte: [hourField, 0] }, { $lt: [hourField, 6] }] },
              { $eq: [hourField, 24] },
            ],
          },
        };
      }
    }

    // query Showtime
    const showtimes = await showtimeModel.find(timeMatch)
      .populate({
        path: "movie",
        match: movieMatch,
      })
      .populate({
        path: "cinema",
        match: cinemaMatch,
      });

    // lọc bỏ showtime không match
    const filtered = showtimes.filter(st => st.movie && st.cinema);

    // unique theo movie._id
    const uniqueMovies = [];
    const seen = new Set();

    for (const st of filtered) {
      const movieId = st.movie._id.toString();
      if (!seen.has(movieId)) {
        seen.add(movieId);
        uniqueMovies.push(st.movie);
      }
    }

    res.status(200).json(uniqueMovies);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


export const getShowtimeById = async (req, res) => {
  try {
    const showtime = await showtimeModel.findById(req.params.id)
      .populate('movie')
      .populate('cinema');
    if (!showtime) return res.status(404).json({ message: 'Showtime not found' });
    res.status(200).json(showtime);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getShowtimesByMovie = async (req, res) => {
  try {
    const { movieId } = req.params;

    const showtimes = await showtimeModel
      .find({ movie: movieId })
      .populate("movie", "title") // Lấy thêm title của movie
      .populate("cinema");

    res.status(200).json(showtimes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getShowtimesByCinema = async (req, res) => {
  try {
    const { cinemaId } = req.params;
    const showtimes = await showtimeModel.find({ cinema: cinemaId })
      .populate("movie", "title posterUrl")
      .populate("cinema", "name location logoUrl");

    res.json(showtimes);
  } catch (error) {
    res.status(500).json({ message: "Lỗi server", error: error.message });
  }
};


export const createShowtime = async (req, res) => {
  try {
    const newShowtime = new showtimeModel(req.body);
    const saved = await newShowtime.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateShowtime = async (req, res) => {
  try {
    const updated = await showtimeModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const deleteShowtime = async (req, res) => {
  try {
    await showtimeModel.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Showtime deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getSeat = async (req, res) => {
  try {
    const { id } = req.params;
    const showtime = await showtimeModel.findById(id).select("seats");

    if (!showtime) {
      return res.status(404).json({ message: "Không tìm thấy suất chiếu" });
    }

    res.json(showtime.seats); // Trả về mảng seats trực tiếp
  } catch (error) {
    res.status(500).json({ message: "Lỗi server", error: error.message });
  }
};

export const searchShowtimes = async (req, res) => {
  try {
    const { movieName, cinemaName, genre, timeSlot } = req.query;

    let filter = {}; // lọc trực tiếp trên Showtime

    // Lấy tất cả suất chiếu theo filter cơ bản (chưa lọc giờ)
    let showtimes = await showtimeModel.find(filter)
      .populate({
        path: "movie",
        match: {
          ...(movieName && { title: { $regex: movieName, $options: "i" } }),
          ...(genre && { genre: { $regex: genre, $options: "i" } })
        }
      })
      .populate({
        path: "cinema",
        match: {
          ...(cinemaName && { name: { $regex: cinemaName, $options: "i" } })
        }
      });

    // Loại suất chiếu không match populate
    showtimes = showtimes.filter(st => st.movie && st.cinema);

    // Nếu có lọc theo khung giờ
    if (timeSlot) {
      showtimes = showtimes.filter(st => {
        const hour = new Date(st.startTime).getHours();

        switch (timeSlot) {
          case "sang":   return hour >= 5 && hour <= 11;
          case "chieu":  return hour >= 12 && hour <= 17;
          case "toi":    return hour >= 18 && hour <= 22;
          case "khuya":  return hour >= 23 || hour <= 4; // qua ngày
          default:       return true;
        }
      });
    }

    res.status(200).json(showtimes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

