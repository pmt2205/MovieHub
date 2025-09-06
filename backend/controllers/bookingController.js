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
      status: "booked"
    });
    await booking.save();

    // Hẹn giờ rollback sau 5 phút
    setTimeout(async () => {
      try {
        const currentBooking = await bookingModel.findById(booking._id);
        if (currentBooking && currentBooking.status === "booked") {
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
          console.log(`⏰ Booking ${booking._id} đã bị hủy do hết hạn giữ ghế.`);
        }
      } catch (err) {
        console.error("❌ Lỗi rollback:", err);
      }
    }, 5 * 60 * 1000);

    return res.status(201).json({
      message: "Đã giữ ghế trong 5 phút. Vui lòng thanh toán để xác nhận.",
      booking
    });
  } catch (error) {
    return res.status(500).json({ message: "Lỗi server", error: error.message });
  }
};

/**
 * Update booking (cập nhật ghế, tổng tiền)
 */
export const updateBooking = async (req, res) => {
  try {
    const { seats, totalPrice, status } = req.body;
    const booking = await bookingModel.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: "Booking không tồn tại" });

    const showtime = await showtimeModel.findById(booking.showtime);
    if (!showtime) return res.status(404).json({ message: "Showtime không tồn tại" });

    // 🔄 Giải phóng ghế cũ
    showtime.seats.forEach(seat => {
      if (booking.seats.includes(seat.seatNumber)) {
        seat.isBooked = false;
      }
    });

    // 🔑 Gán ghế mới
    if (seats) {
      booking.seats = seats;
      showtime.seats.forEach(seat => {
        if (seats.includes(seat.seatNumber)) {
          seat.isBooked = true;
        }
      });
    }

    if (totalPrice !== undefined) booking.totalPrice = totalPrice;
    if (status) booking.status = status;

    await booking.save();
    await showtime.save();

    res.json({ message: "Booking updated", booking });
  } catch (error) {
    res.status(500).json({ message: "Lỗi server", error: error.message });
  }
};

export const confirmBooking = async (req, res) => {
  try {
    const booking = await bookingModel.findById(req.params.id).populate("showtime");
    if (!booking) return res.status(404).json({ message: "Booking không tồn tại" });

    if (booking.status === "paid") {
      return res.json({ message: "Booking đã thanh toán rồi", booking });
    }

    if (booking.status === "cancelled") {
      return res.status(400).json({ message: "Booking đã hết hạn giữ ghế" });
    }

    booking.status = "paid";
    await booking.save();

    const showtime = await showtimeModel.findById(booking.showtime._id);
    if (showtime) {
      showtime.seats.forEach(seat => {
        if (booking.seats.includes(seat.seatNumber)) {
          seat.isBooked = true; // lock tất cả ghế trong booking
        }
      });
      await showtime.save();
    }

    res.json({ message: "Thanh toán thành công", booking });
  } catch (error) {
    res.status(500).json({ message: "Lỗi server", error: error.message });
  }
};



/**
 * Hủy booking
 */
export const cancelBooking = async (req, res) => {
  try {
    const booking = await bookingModel.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: "Booking không tồn tại" });

    if (booking.status === "paid") {
      return res.status(400).json({ message: "Không thể xóa booking đã thanh toán" });
    }

    // Trả lại ghế
    const st = await showtimeModel.findById(booking.showtime);
    if (st) {
      st.seats.forEach(seat => {
        if (booking.seats.includes(seat.seatNumber)) {
          seat.isBooked = false;
        }
      });
      await st.save();
    }

    await booking.deleteOne();
    res.json({ message: "Booking cancelled" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
