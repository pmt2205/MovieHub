import reviewModel from "../models/reviewModel.js";
import bookingModel from "../models/bookingModel.js";

export const createReview = async (req, res) => {
  try {
    const { movieId, rating, comment } = req.body;
    const userId = req.user._id;

    if (!movieId || !rating) {
      return res.status(400).json({ message: "Thiếu dữ liệu" });
    }

    // Kiểm tra user có từng mua vé phim này chưa
    const booking = await bookingModel.findOne({
      user: userId,
      status: "paid",
    }).populate({
      path: "showtime",
      match: { movie: movieId },
    });

    if (!booking || !booking.showtime) {
      return res.status(400).json({ message: "Bạn chưa mua vé phim này nên không thể review" });
    }

    // Kiểm tra đã review phim này chưa
    const existed = await reviewModel.findOne({ user: userId, movie: movieId });
    if (existed) {
      return res.status(400).json({ message: "Bạn đã review phim này rồi" });
    }

    const review = new reviewModel({
      user: userId,
      movie: movieId,
      rating,
      comment,
    });
    await review.save();

    res.status(201).json({ message: "Đánh giá thành công", review });
  } catch (error) {
    console.error("Lỗi tạo review:", error);
    res.status(500).json({ message: "Lỗi server", error: error.message });
  }
};


// Lấy tất cả review theo movie
export const getReviewsByMovie = async (req, res) => {
  try {
    const { movieId } = req.params;

    const reviews = await reviewModel.find({ movie: movieId })
      .populate("user", "name avatar")
      .sort({ createdAt: -1 });

    res.json({ success: true, reviews });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
