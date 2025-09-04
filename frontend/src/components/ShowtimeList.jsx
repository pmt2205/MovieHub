import React, { useState, useEffect, useMemo, useContext } from "react";
import axios from "axios";
import { AppContent } from "../context/AppContext";
import TicketFooter from "./TicketFooter";
import { FaMapMarkerAlt, FaCalendarDay } from 'react-icons/fa';

const ShowtimeList = ({ showtimes, groupBy = "cinema" }) => {
    const { backendUrl } = useContext(AppContent);
    const [selectedDate, setSelectedDate] = useState(null);
    const [selectedShowtime, setSelectedShowtime] = useState(null);
    const [seats, setSeats] = useState([]);
    const [loadingSeats, setLoadingSeats] = useState(false);
    const [selectedSeats, setSelectedSeats] = useState([]);

    // Lấy danh sách ngày chiếu (unique)
    const dates = useMemo(() => {
        if (!Array.isArray(showtimes)) return [];
        return [...new Set(showtimes.map(s => new Date(s.startTime).toLocaleDateString("vi-VN")))];
    }, [showtimes]);

    // Gán ngày mặc định là ngày đầu tiên có suất chiếu
    useEffect(() => {
        if (dates.length > 0 && !selectedDate) {
            setSelectedDate(dates[0]);
        }
    }, [dates, selectedDate]);

    // Lọc suất chiếu theo ngày đã chọn
    const filteredShowtimes = useMemo(() => {
        return showtimes?.filter(s =>
            new Date(s.startTime).toLocaleDateString("vi-VN") === selectedDate
        ) || [];
    }, [showtimes, selectedDate]);

    const groupedShowtimesArray = useMemo(() => {
        return Object.values(
            filteredShowtimes.reduce((acc, s) => {
                const id = groupBy === "cinema" ? s.cinema._id : s.movie._id;
                if (!acc[id]) {
                    acc[id] = {
                        key: id,
                        cinema: s.cinema,
                        movie: s.movie,
                        showtimes: []
                    };
                }
                acc[id].showtimes.push(s);
                return acc;
            }, {})
        );
    }, [filteredShowtimes, groupBy]);

    // Lấy danh sách ghế khi chọn suất chiếu
    useEffect(() => {
        if (!selectedShowtime) return;
        const fetchSeats = async () => {
            setLoadingSeats(true);
            try {
                const res = await axios.get(`${backendUrl}/showtime/${selectedShowtime._id}/seats`);
                setSeats(res.data);
                setSelectedSeats([]);
            } catch (error) {
                console.error("Lỗi khi lấy danh sách ghế:", error);
                setSeats([]);
            } finally {
                setLoadingSeats(false);
            }
        };
        fetchSeats();
    }, [selectedShowtime, backendUrl]);

    // Chọn ghế
    const toggleSeatSelection = (seat) => {
        if (seat.isBooked) return;
        setSelectedSeats(prev =>
            prev.includes(seat._id)
                ? prev.filter(id => id !== seat._id)
                : [...prev, seat._id]
        );
    };

    if (!Array.isArray(showtimes) || showtimes.length === 0) {
        return <p className="py-16 text-center text-gray-400">Không có suất chiếu nào</p>;
    }

    return (
        <section className="py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-4xl font-extrabold text-white mb-8">Lịch chiếu & Đặt vé</h2>

                {/* Date Selection */}
                <div className="mb-10 bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-700">
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-purple-400">
                        <FaCalendarDay /> Chọn ngày xem
                    </h3>
                    <div className="flex space-x-4 overflow-x-auto pb-2">
                        {dates.map((date, index) => (
                            <button
                                key={index}
                                onClick={() => {
                                    setSelectedDate(date);
                                    setSelectedShowtime(null);
                                    setSeats([]);
                                    setSelectedSeats([]);
                                }}
                                className={`min-w-[100px] flex-shrink-0 px-6 py-3 rounded-xl font-semibold transition-colors duration-200 ease-in-out ${selectedDate === date
                                    ? "bg-purple-600 text-white shadow-lg transform scale-105"
                                    : "bg-gray-700 text-gray-300 hover:bg-purple-700 hover:text-white"
                                    }`}
                            >
                                {date}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Showtime List by Cinema */}
                {/* Danh sách suất chiếu */}
                <div className="space-y-8">
                    {groupedShowtimesArray.map((group, index) => (
                        <div key={index} className="bg-gray-800 p-8 rounded-2xl shadow-lg border border-gray-700">
                            {groupBy === "cinema" ? (
                                // 📌 Hiển thị theo rạp
                                <div className="mb-6 flex items-center space-x-4">
                                    <img src={`${backendUrl}${group.cinema.logoUrl}`} alt={group.cinema.name} className="w-16 h-16 rounded-full object-cover border-2 border-gray-600" />
                                    <div>
                                        <h3 className="text-2xl font-bold text-white">{group.cinema.name}</h3>
                                        <div className="text-gray-400 flex items-center space-x-2 text-sm mt-1">
                                            <FaMapMarkerAlt className="text-purple-400" />
                                            <span>{group.cinema.location}</span>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                // 📌 Hiển thị theo phim
                                <div className="mb-6 flex items-center space-x-4">
                                    <img src={`${backendUrl}${group.movie.posterUrl}`} alt={group.movie.title} className="w-16 h-24 rounded-lg object-cover border-2 border-gray-600" />
                                    <div>
                                        <h3 className="text-2xl font-bold text-white">{group.movie.title}</h3>
                                        <div className="text-gray-400 text-sm mt-1">
                                            {group.movie.duration} phút | {group.movie.genre}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Suất chiếu */}
                            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-4">
                                {group.showtimes.map((s, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setSelectedShowtime(s)}
                                        className={`px-5 py-3 rounded-lg text-white text-center transition-colors duration-200 ease-in-out ${selectedShowtime?._id === s._id
                                            ? "bg-purple-600 shadow-lg transform scale-105"
                                            : "bg-gray-700 hover:bg-purple-700"
                                            }`}
                                    >
                                        <div className="text-lg font-bold">
                                            {new Date(s.startTime).toLocaleTimeString("vi-VN", {
                                                hour: "2-digit",
                                                minute: "2-digit",
                                            })}
                                        </div>
                                        <div className="text-xs text-gray-400">{s.format || "2D"}</div>
                                        <div className="text-xs text-yellow-400 font-semibold">
                                            {s.price.toLocaleString()}đ
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Seat Selection */}
                {selectedShowtime && (
                    <div className="mt-12 p-8 bg-gray-800 rounded-2xl shadow-lg border border-gray-700">
                        <h3 className="text-2xl font-bold mb-6 text-purple-400">
                            Chọn ghế cho suất chiếu {new Date(selectedShowtime.startTime).toLocaleTimeString("vi-VN")}
                        </h3>
                        {loadingSeats ? (
                            <p className="text-gray-400 text-center animate-pulse">Đang tải danh sách ghế...</p>
                        ) : (
                            <div>
                                <div className="text-center mb-6">
                                    <div className="inline-block px-10 py-2 rounded-full bg-gray-600 text-white font-semibold shadow-inner">
                                        Màn hình
                                    </div>
                                    <div className="w-full h-1 bg-gray-700 rounded-full mt-2"></div>
                                </div>
                                <div className="flex justify-center items-center">
                                    <div className="grid grid-cols-10 sm:grid-cols-12 md:grid-cols-16 gap-3">
                                        {seats.map((seat) => (
                                            <div
                                                key={seat._id}
                                                onClick={() => toggleSeatSelection(seat)}
                                                className={`flex items-center justify-center w-10 h-10 md:w-12 md:h-12 text-sm font-semibold rounded-lg cursor-pointer transition-transform duration-200 ease-in-out hover:scale-110 ${seat.isBooked
                                                    ? "bg-gray-600 text-gray-400 cursor-not-allowed"
                                                    : selectedSeats.includes(seat._id)
                                                        ? "bg-purple-600 text-white"
                                                        : "bg-green-500 text-white hover:bg-green-600"
                                                    }`}
                                            >
                                                {seat.seatNumber}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="flex justify-center items-center mt-6 space-x-4 text-sm text-gray-400">
                                    <div className="flex items-center space-x-2">
                                        <div className="w-4 h-4 rounded-full bg-green-500"></div>
                                        <span>Trống</span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <div className="w-4 h-4 rounded-full bg-purple-600"></div>
                                        <span>Đang chọn</span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <div className="w-4 h-4 rounded-full bg-gray-600"></div>
                                        <span>Đã bán</span>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
            <TicketFooter
                movie={selectedShowtime?.movie?.title || ""}
                cinema={selectedShowtime?.cinema?.name || ""}
                room={selectedShowtime?.room || ""}
                selectedSeats={selectedSeats.map(id => {
                    const seat = seats.find(s => s._id === id);
                    return seat ? seat.seatNumber : "";
                })}
                allSeats={seats}
                showtime={selectedShowtime}
            />
        </section>
    );
};

export default ShowtimeList;