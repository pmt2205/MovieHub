import bookingModel from "../models/bookingModel.js"
import showtimeModel from "../models/showtimeModel.js";

export const getBooking = async (req, res) => {
    try {
        const data = await bookingModel.find().populate('user', 'name email phone')
            .populate({
                path: 'showtime',
                populate: {
                    path: 'movie cinema',
                    select: 'title name location'
                }
            });
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

export const getBookingById = async (req, res) => {
    try {
        const data = await bookingModel.findById(req.params.id)
            .populate('user', 'name email')
            .populate({
                path: 'showtime',
                populate: { path: 'movie cinema', select: 'title name posterUrl' }
            });

        if (!data) return res.status(404).json({ message: 'Không tìm thấy booking' });

        res.json(data);
    } catch (error) {
        res.status(500).json({ message: 'Lỗi server', error: error.message });
    }
}

export const getBookingByUser = async (req, res) => {
    try {
        const data = await bookingModel.find({ user: req.params.id })
            .sort({ createdAt: -1 })
            .populate({
                path: 'showtime',
                populate: { path: 'movie cinema', select: 'title name' }
            });

        res.json(data);
    } catch (error) {
        res.status(500).json({ message: 'Lỗi server', error: error.message });
    }
}

export const createBooking = async (req, res) => {
  try {
    const { user, showtime, seats, totalPrice } = req.body;

    if (!user || !showtime || !seats || seats.length === 0) {
      return res.status(400).json({ message: "Thông tin không hợp lệ" });
    }

    const showtimeDoc = await showtimeModel.findById(showtime);
    if (!showtimeDoc) {
      return res.status(404).json({ message: "Không tìm thấy lịch chiếu" });
    }

    // Tạo map để kiểm tra nhanh
    const seatMap = new Map();
    showtimeDoc.seats.forEach(seat => {
      seatMap.set(seat.seatNumber, seat);
    });

    const invalidSeats = [];
    const alreadyBookedSeats = [];

    for (const seat of seats) {
      const seatInfo = seatMap.get(seat);
      if (!seatInfo) {
        invalidSeats.push(seat);
      } else if (seatInfo.isBooked) {
        alreadyBookedSeats.push(seat);
      }
    }

    if (invalidSeats.length > 0) {
      return res
        .status(400)
        .json({ message: `Ghế không tồn tại: ${invalidSeats.join(", ")}` });
    }

    if (alreadyBookedSeats.length > 0) {
      return res
        .status(400)
        .json({ message: `Ghế đã được đặt: ${alreadyBookedSeats.join(", ")}` });
    }

    // Đánh dấu ghế đã được giữ
    showtimeDoc.seats.forEach(seat => {
      if (seats.includes(seat.seatNumber)) {
        seat.isBooked = true;
      }
    });

    showtimeDoc.markModified("seats");
    await showtimeDoc.save();

    // ✅ Lưu booking với status "booked"
    const booking = new bookingModel({
      user,
      showtime,
      seats,
      totalPrice,
      status: "booked"
    });

    await booking.save();

    // ⏳ Sau 5 phút nếu chưa thanh toán thì rollback
    setTimeout(async () => {
      try {
        const currentBooking = await bookingModel.findById(booking._id);
        if (currentBooking && currentBooking.status !== "paid") {
          // Trả lại ghế
          const st = await showtimeModel.findById(currentBooking.showtime);
          if (st) {
            st.seats.forEach(seat => {
              if (currentBooking.seats.includes(seat.seatNumber)) {
                seat.isBooked = false;
              }
            });
            st.markModified("seats");
            await st.save();
          }

          // Cập nhật booking thành cancelled
          currentBooking.status = "cancelled";
          await currentBooking.save();

          console.log(`⏰ Booking ${booking._id} đã bị hủy do quá hạn thanh toán.`);
        }
      } catch (err) {
        console.error("Lỗi khi hủy booking:", err);
      }
    }, 1 * 60 * 1000); // 5 phút

    res.status(201).json({ message: "Đặt vé thành công", booking });
  } catch (error) {
    console.error("Lỗi đặt vé:", error);
    res.status(500).json({ message: "Lỗi server", error: error.message });
  }
};

export const updateBooking = async (req, res) => {
    try {
        const { status } = req.body;
        const booking = await bookingModel.findById(req.params.id);
        if (!booking) {
            return res.status(404).json({ message: 'Booking không tồn tại' });
        }
        booking.status = status;
        await booking.save();

        res.json({ message: `Đã cập nhật trạng thái booking: ${status}`, booking });
    } catch (error) {
        res.status(500).json({ message: 'Lỗi server', error: error.message });
    }
};

export const reserveSeats = async (req, res) => {
  try {
    const { user, showtime, seats, totalPrice } = req.body;

    if (!user || !showtime || !seats || seats.length === 0) {
      return res.status(400).json({ message: "Thiếu thông tin giữ ghế" });
    }

    const showtimeDoc = await showtimeModel.findById(showtime);
    if (!showtimeDoc) {
      return res.status(404).json({ message: "Không tìm thấy suất chiếu" });
    }

    // Kiểm tra ghế đã bị đặt chưa
    const invalidSeats = [];
    const alreadyBookedSeats = [];

    for (const seat of seats) {
      const seatInfo = showtimeDoc.seats.find(s => s.seatNumber === seat);
      if (!seatInfo) invalidSeats.push(seat);
      else if (seatInfo.isBooked) alreadyBookedSeats.push(seat);
    }

    if (invalidSeats.length > 0) {
      return res.status(400).json({ message: `Ghế không tồn tại: ${invalidSeats.join(", ")}` });
    }

    if (alreadyBookedSeats.length > 0) {
      return res.status(409).json({ message: `Ghế đã được giữ/đặt: ${alreadyBookedSeats.join(", ")}` });
    }

    // Đánh dấu ghế tạm thời
    showtimeDoc.seats.forEach(seat => {
      if (seats.includes(seat.seatNumber)) {
        seat.isBooked = true;
      }
    });
    await showtimeDoc.save();

    // Tạo booking tạm thời
    const booking = new bookingModel({
      user,
      showtime,
      seats,
      totalPrice,
      status: "booked" // pending
    });
    await booking.save();

    // Hẹn giờ rollback sau 5 phút
    setTimeout(async () => {
      try {
        const currentBooking = await bookingModel.findById(booking._id);
        if (currentBooking && currentBooking.status === "booked") {
          // Trả lại ghế
          const st = await showtimeModel.findById(currentBooking.showtime);
          if (st) {
            st.seats.forEach(seat => {
              if (currentBooking.seats.includes(seat.seatNumber)) {
                seat.isBooked = false;
              }
            });
            await st.save();
          }

          currentBooking.status = "cancelled";
          await currentBooking.save();
          console.log(`⏰ Booking ${booking._id} đã bị hủy do hết 5p.`);
        }
      } catch (err) {
        console.error("❌ Lỗi rollback:", err);
      }
    }, 1 * 60 * 1000);

    return res.status(201).json({ 
      message: "Đã giữ ghế trong 5 phút. Vui lòng thanh toán để xác nhận.", 
      booking 
    });
  } catch (error) {
    return res.status(500).json({ message: "Lỗi server", error: error.message });
  }
};

/**
 * Xác nhận thanh toán (confirm)
 */
export const confirmBooking = async (req, res) => {
  try {
    const booking = await bookingModel.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: "Booking không tồn tại" });

    if (booking.status === "paid") {
      return res.json({ message: "Booking đã thanh toán rồi", booking });
    }

    if (booking.status === "cancelled") {
      return res.status(400).json({ message: "Booking đã hết hạn giữ ghế" });
    }

    booking.status = "paid";
    await booking.save();

    return res.json({ message: "Thanh toán thành công, booking đã được xác nhận", booking });
  } catch (error) {
    return res.status(500).json({ message: "Lỗi server", error: error.message });
  }
};

export const cancelBooking = async (req, res) => {
  try {
    const booking = await bookingModel.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    if (booking.status === "paid") {
      return res.status(400).json({ message: "Không thể xóa booking đã thanh toán" });
    }

    await bookingModel.findByIdAndDelete(req.params.id);

    res.json({ message: "Booking deleted successfully" });
  } catch (err) {
    console.error("❌ Delete booking error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
