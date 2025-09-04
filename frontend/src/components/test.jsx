import { useNavigate } from "react-router-dom";
import axios from "axios";
import React, { useEffect, useState, useContext } from "react";
import { AppContent } from "../context/AppContext";

const TicketFooter = ({ movie, cinema, room, selectedSeats = [], allSeats = [], showtime }) => {
  const [totalPrice, setTotalPrice] = useState(0);
  const [bookingId, setBookingId] = useState(null);
  const [timeLeft, setTimeLeft] = useState(60); // 5 phút = 300 giây
  const { user } = useContext(AppContent);
  const navigate = useNavigate();

  // Tính tổng tiền khi chọn ghế
  useEffect(() => {
    if (selectedSeats.length > 0 && allSeats.length > 0) {
      const total = selectedSeats.reduce((sum, seatNumber) => {
        const seatInfo = allSeats.find(s => s.seatNumber === seatNumber);
        return sum + (seatInfo?.price || 0);
      }, 0);
      setTotalPrice(total);
    } else {
      setTotalPrice(0);
    }
  }, [selectedSeats, allSeats]);

  // Gọi API giữ ghế ngay khi chọn ghế
  useEffect(() => {
    const reserveSeats = async () => {
      if (!user || !(user._id || user.id)) return;
      if (!showtime || selectedSeats.length === 0) return;

      try {
        const showtimeId = typeof showtime === "string" ? showtime : (showtime._id || showtime.id);

        const body = {
          user: user._id || user.id,
          showtime: showtimeId,
          seats: selectedSeats,
          totalPrice,
        };

        if (bookingId) {
          // update booking nếu đã có
          await axios.put(`http://localhost:4000/booking/${bookingId}`, body);
        } else {
          // reserve mới
          const res = await axios.post("http://localhost:4000/booking", body);
          setBookingId(res.data.booking._id || res.data.booking.id);
          setTimeLeft(60); // reset countdown
        }
      } catch (err) {
        console.error("❌ Lỗi giữ ghế:", err);
        alert(err.response?.data?.message || "Giữ ghế thất bại, vui lòng thử lại!");
      }
    };

    if (selectedSeats.length > 0) {
      reserveSeats();
    } else if (bookingId) {
      // Nếu bỏ chọn hết ghế thì hủy booking
      axios.delete(`http://localhost:4000/booking/${bookingId}/cancel`);
      setBookingId(null);
      setTimeLeft(0);
    }
  }, [selectedSeats]);

  // Đếm ngược 5 phút
  useEffect(() => {
    if (!bookingId || timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          // hết giờ thì cancel booking
          axios.delete(`http://localhost:4000/booking/${bookingId}/cancel`);
          setBookingId(null);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [bookingId, timeLeft]);

  // Hàm chuyển sang thanh toán
  const goToPayment = () => {
    if (!bookingId) {
      alert("Chưa giữ ghế, vui lòng thử lại!");
      return;
    }
    navigate(`/payment/${bookingId}`);
  };

  if (selectedSeats.length === 0) return null;

  return (
    <div className="fixed bottom-0 left-0 w-full bg-white shadow-lg border-t border-gray-300 p-4 z-50">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="flex-1">
          <p className="font-bold text-gray-700">{movie}</p>
          <p className="text-sm text-gray-600">{cinema} - {room}</p>
          <p className="text-sm text-gray-600">Ghế: {selectedSeats.join(", ")}</p>
        </div>

        <div className="flex items-center gap-4">
          <p className="font-bold text-lg text-red-500">{totalPrice.toLocaleString()} đ</p>
          {timeLeft > 0 && (
            <p className="text-sm text-gray-500">
              Còn {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, "0")}
            </p>
          )}
          <button
            onClick={goToPayment}
            className="bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600"
          >
            Thanh toán
          </button>
        </div>
      </div>
    </div>
  );
};

export default TicketFooter;
