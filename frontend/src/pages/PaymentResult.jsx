import React from "react";
import { useEffect, useState, useContext } from "react";
import { useLocation, Link } from "react-router-dom";
import axios from "axios";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { QRCodeCanvas } from "qrcode.react";
import { AppContent } from "../context/AppContext";
import { FaCheckCircle, FaTimesCircle } from 'react-icons/fa';
import { BsTicketFill, BsCreditCardFill } from "react-icons/bs";

const PaymentResult = () => {
  const location = useLocation();
  const { backendUrl } = useContext(AppContent);
  const [payment, setPayment] = useState(null);
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);

  const query = new URLSearchParams(location.search);
  const orderId = query.get("orderId");
  const resultCode = query.get("resultCode");

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        if (orderId) {
          const payRes = await axios.get(`${backendUrl}/payment/${orderId}`);
          setPayment(payRes.data);

          const bookingId = orderId.split("_")[0];
          const bookRes = await axios.get(`${backendUrl}/booking/${bookingId}`);
          setBooking(bookRes.data);

          if (resultCode === "0") {
            // ✅ confirm booking
            await axios.put(`${backendUrl}/booking/${bookingId}`);
          }
        }
      } catch (err) {
        console.error("Lỗi fetch kết quả thanh toán", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [orderId, resultCode, backendUrl]);

  const isSuccess = resultCode === "0";
  const statusColor = isSuccess ? "text-green-400" : "text-red-400";
  const statusTitle = isSuccess ? "Thanh toán thành công!" : "Thanh toán thất bại";
  const statusDescription = isSuccess
    ? "Vé của bạn đã được xác nhận. Vui lòng xuất trình mã QR để vào rạp. Chúc bạn có một trải nghiệm xem phim tuyệt vời!"
    : "Đã xảy ra lỗi trong quá trình thanh toán. Vui lòng kiểm tra lại thông tin hoặc thử lại sau.";

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 text-gray-400 flex items-center justify-center">
        <div className="text-xl animate-pulse">Đang tải kết quả...</div>
      </div>
    );
  }

  return (
    <div className="bg-gray-950 min-h-screen text-gray-100">
      <Header />
      <main className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 mt-16">
        <div className="w-full max-w-4xl">
          <div className="bg-gray-900 border border-gray-800 rounded-2xl shadow-2xl p-6 sm:p-12">
            <div className="flex flex-col items-center text-center mb-10">
              <div
                className={`w-24 h-24 rounded-full flex items-center justify-center text-5xl mb-6 ${isSuccess ? "bg-green-600/20 text-green-400" : "bg-red-600/20 text-red-400"}`}
              >
                {isSuccess ? <FaCheckCircle /> : <FaTimesCircle />}
              </div>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-2">
                Kết quả thanh toán
              </h1>
              <p className={`text-xl font-semibold ${statusColor} mb-2`}>{statusTitle}</p>
              <p className="text-gray-400 max-w-prose">{statusDescription}</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-sm">
              {booking && (
                <div className="bg-gray-800 rounded-xl p-6 shadow-inner">
                  <h2 className="text-lg font-bold text-purple-400 mb-4 border-b border-gray-700 pb-2 flex items-center gap-2">
                    <BsTicketFill /> Thông tin đặt vé
                  </h2>
                  <div className="space-y-4">
                    {/* Poster phim */}
                    {booking.showtime?.movie?.posterUrl && (
                      <div className="mb-4 w-full flex justify-center">
                        <div className="w-64 h-64 rounded-lg overflow-hidden">
                          <img
                            src={`${backendUrl}${booking.showtime.movie.posterUrl}`}
                            alt={booking.showtime.movie.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                    )}

                    <div className="space-y-3">
                      <p className="text-2xl font-bold text-white text-center">{booking.showtime?.movie?.title || "N/A"}</p>
                      <div>
                        <span className="font-medium text-gray-300">Rạp:  </span>
                        <span className="text-white">{booking.showtime?.cinema?.name || "N/A"}</span>
                      </div>
                      <div>
                        <span className="font-medium text-gray-300">Phòng:  </span>
                        <span className="text-white">{booking.showtime?.room || "N/A"}</span>
                      </div>
                      <div>
                        <span className="font-medium text-gray-300">Ghế:  </span>
                        <span className="text-white">{booking.seats?.join(", ") || "N/A"}</span>
                      </div>
                      <div>
                        <span className="font-medium text-gray-300">Thời gian chiếu:  </span>
                        <span className="text-white">{new Date(booking.showtime?.startTime).toLocaleString('vi-VN') || "N/A"}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {payment && (
                <div className="bg-gray-800 rounded-xl p-6 shadow-inner flex flex-col items-center">
                  <h2 className="text-lg font-bold text-purple-400 mb-4 border-b border-gray-700 pb-2 w-full flex items-center gap-2">
                    <BsCreditCardFill /> Thông tin thanh toán
                  </h2>
                  <div className="w-full space-y-4">
                    {/* QR Code hiển thị mã đơn hàng */}
                    {isSuccess && (
                      <div className="mb-4 flex items-center justify-center">
                        <div className="w-64 h-64 bg-white rounded-lg flex items-center justify-center p-4">
                          <QRCodeCanvas
                            value={payment.orderId}
                            size={220}   // giữ QR nhỏ hơn box một chút
                            bgColor="#FFFFFF"
                            fgColor="#000000"
                            level="H"
                          />
                        </div>
                      </div>
                    )}

                    <div>
                      <span className="font-medium text-gray-300">Phương thức:  </span>
                      <span className="text-white">{payment.method}</span>
                    </div>
                    <div>
                      <span className="font-medium text-gray-300">Trạng thái:  </span>
                      <span className={`font-semibold ${isSuccess ? "text-green-400" : "text-red-400"}`}>{payment.status}</span>
                    </div>
                    <div>
                      <span className="font-medium text-gray-300">Mã đơn hàng:  </span>
                      <span className="text-white text-sm break-all text-right">{payment.orderId}</span>
                    </div>
                    <div className="pt-5 border-t border-gray-700 mt-2 flex justify-between">
                      <span className="text-lg font-bold text-white">Tổng tiền:  </span>
                      <span className="text-lg font-bold text-purple-400">
                        {booking.totalPrice?.toLocaleString() || "0"} đ
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
            <div className="mt-10 text-center">
              {isSuccess ? (
                <Link
                  to="/"
                  className="inline-flex items-center px-8 py-4 bg-purple-600 text-white font-bold rounded-full hover:bg-purple-700 transition-colors duration-300 transform hover:scale-105"
                >
                  Về trang chủ
                </Link>
              ) : (
                <Link
                  to="/"
                  className="inline-flex items-center px-8 py-4 bg-gray-700 text-gray-300 font-bold rounded-full hover:bg-gray-600 transition-colors duration-300 transform hover:scale-105"
                >
                  Thử lại sau
                </Link>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PaymentResult;