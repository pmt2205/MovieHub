import { useNavigate } from "react-router-dom";
import axios from "axios";
import React, { useEffect, useState, useContext } from "react";
import { AppContent } from "../context/AppContext";
import { BsTicketFill } from "react-icons/bs";


const TicketFooter = ({ movie, cinema, room, selectedSeats = [], allSeats = [], showtime }) => {
  const [totalPrice, setTotalPrice] = useState(0);
  const [bookingId, setBookingId] = useState(null);
  const [timeLeft, setTimeLeft] = useState(300); // 5 phút = 300 giây
  const { user } = useContext(AppContent);
  const navigate = useNavigate();

  // ✅ Tính tổng tiền khi chọn ghế
  useEffect(() => {
    if (selectedSeats.length > 0 && allSeats.length > 0) {
      const total = selectedSeats.reduce((sum, seatNumber) => {
        const seatInfo = allSeats.find((s) => s.seatNumber === seatNumber);
        return sum + (seatInfo?.price || 0);
      }, 0);
      setTotalPrice(total);
    } else {
      setTotalPrice(0);
    }
  }, [selectedSeats, allSeats]);

  // ✅ Gọi API giữ ghế ngay khi chọn ghế
  useEffect(() => {
    const reserveSeats = async () => {
      if (!user || !(user._id || user.id)) return;
      if (!showtime || selectedSeats.length === 0) return;

      try {
        const showtimeId =
          typeof showtime === "string" ? showtime : showtime._id || showtime.id;

        // 🔑 Tính lại totalPrice trực tiếp để tránh 0
        const total = selectedSeats.reduce((sum, seatNumber) => {
          const seatInfo = allSeats.find((s) => s.seatNumber === seatNumber);
          return sum + (seatInfo?.price || 0);
        }, 0);

        const body = {
          user: user._id || user.id,
          showtime: showtimeId,
          seats: selectedSeats,
          totalPrice: total,
        };

        if (bookingId) {
          await axios.put(`http://localhost:4000/booking/${bookingId}`, {
            seats: selectedSeats,
            totalPrice: total
          });
        } else {
          const res = await axios.post("http://localhost:4000/booking", {
            user: user._id || user.id,
            showtime: showtimeId,
            seats: selectedSeats,
            totalPrice: total,
          });
          setBookingId(res.data.booking._id);
          setTimeLeft(300);
        }

      } catch (err) {
        console.error("❌ Lỗi giữ ghế:", err);
        alert(
          err.response?.data?.message || "Giữ ghế thất bại, vui lòng thử lại!"
        );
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

  // ✅ Đếm ngược 5 phút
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

  // ✅ Chuyển sang trang thanh toán
  const goToPayment = () => {
    if (!bookingId) {
      alert("Chưa giữ ghế, vui lòng thử lại!");
      return;
    }
    navigate(`/payment/${bookingId}`);
  };

  if (selectedSeats.length === 0) return null;

  return (
    <div className="fixed bottom-0 left-0 w-full bg-gray-800 shadow-2xl border-t border-gray-700 p-4 z-50">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-gray-200">
        <div className="flex items-center gap-4 flex-1">
          <BsTicketFill className="text-purple-400 text-3xl hidden md:block" />
          <div>
            <p className="font-bold text-lg text-white">{movie}</p>
            <p className="text-sm text-gray-400"> Phòng: {room} | Ghế: {selectedSeats.join(", ")}</p>
          </div>
        </div>

        <div className="flex items-center gap-6 md:justify-end">
          <div className="flex flex-col items-center">
            <p className="text-sm text-gray-400">Tổng cộng</p>
            <p className="font-bold text-2xl text-purple-400">
              {totalPrice.toLocaleString()} đ
            </p>
          </div>
          {timeLeft > 0 && (
            <div className="flex flex-col items-center">
              <p className="text-sm text-gray-400">Thời gian giữ ghế</p>
              <p className={`font-bold text-xl ${timeLeft <= 60 ? 'text-red-500 animate-pulse' : 'text-yellow-400'}`}>
                {Math.floor(timeLeft / 60)}:
                {String(timeLeft % 60).padStart(2, "0")}
              </p>
            </div>
          )}
          <button
            onClick={goToPayment}
            className="bg-purple-600 text-white px-8 py-3 rounded-full font-bold text-lg hover:bg-purple-700 transition-colors duration-300 transform hover:scale-105 shadow-lg"
          >
            Thanh toán
          </button>
        </div>
      </div>
    </div>
  );
};

export default TicketFooter;
