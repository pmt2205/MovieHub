import { useParams } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AppContent } from "../context/AppContext";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { BsCreditCardFill } from "react-icons/bs";

const Payment = () => {
    const { bookingId } = useParams();
    const { backendUrl } = useContext(AppContent);
    const [booking, setBooking] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchBooking = async () => {
            try {
                const res = await axios.get(`${backendUrl}/booking/${bookingId}`);
                setBooking(res.data);
                setLoading(false);
            } catch (err) {
                console.error("Lỗi khi lấy thông tin booking:", err);
                setError("Không tìm thấy thông tin đặt vé. Vui lòng thử lại.");
                setLoading(false);
            }
        };
        fetchBooking();
    }, [bookingId, backendUrl]);

    const handleMomoPay = async () => {
        try {
            const res = await axios.post(`${backendUrl}/momo`, {
                bookingId,
                amount: booking.totalPrice,
            });
            window.location.href = res.data.payUrl;
        } catch (err) {
            console.error("Thanh toán MoMo thất bại", err);
            alert("Thanh toán MoMo thất bại, vui lòng thử lại!");
        }
    };

    if (loading) {
        return (
            <div className="bg-gray-900 min-h-screen flex items-center justify-center">
                <p className="text-white text-lg animate-pulse">Đang tải...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-gray-900 min-h-screen pt-20 flex flex-col items-center justify-center">
                <p className="text-red-500 text-lg">{error}</p>
            </div>
        );
    }

    return (
        <div className="bg-gray-900 min-h-screen text-gray-100">
            <Header />
            <main className="pt-24 pb-16">
                <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-gray-800 p-8 rounded-2xl shadow-lg border border-gray-700">
                        <div className="flex items-center justify-center mb-6 text-purple-400">
                            <BsCreditCardFill className="text-5xl" />
                        </div>
                        <h1 className="text-3xl font-bold text-center mb-6 text-white">Xác nhận thanh toán</h1>
                        <div className="space-y-4 mb-6 text-lg text-gray-300">
                            <p>
                                <span className="font-semibold">Phim:  </span>
                                <span className="text-white">{booking.showtime.movie.title}</span>
                            </p>
                            <p>
                                <span className="font-semibold">Rạp:  </span>
                                <span className="text-white">{booking.showtime.cinema.name}</span>
                            </p>
                            <p>
                                <span className="font-semibold">Ghế:  </span>
                                <span className="text-white">{booking.seats.join(", ")}</span>
                            </p>
                            <div className="border-t border-gray-700 pt-4">
                                <p className="flex justify-between font-bold text-2xl text-purple-400">
                                    <span>Tổng tiền:</span>
                                    <span>{booking.totalPrice.toLocaleString()} đ</span>
                                </p>
                            </div>
                        </div>

                        <button
                            onClick={handleMomoPay}
                            className="w-full mt-4 bg-pink-600 text-white font-semibold text-lg py-4 rounded-xl hover:bg-pink-700 transition-colors duration-300 transform hover:scale-105"
                        >
                            Thanh toán bằng MoMo
                        </button>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default Payment;