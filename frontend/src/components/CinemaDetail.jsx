import React, { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import Header from "../components/Header";
import axios from "axios";
import { AppContent } from "../context/AppContext";
import ShowtimeList from "../components/ShowtimeList";

import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaClock,
  FaArrowRight,
} from "react-icons/fa";

const CinemaDetail = () => {
  const { id } = useParams();
  const { backendUrl } = useContext(AppContent);
  const [cinema, setCinema] = useState(null);
  const [showtimes, setShowtimes] = useState([]);
  const [loadingShowtimes, setLoadingShowtimes] = useState(true);

  useEffect(() => {
    const fetchShowtimes = async () => {
      setLoadingShowtimes(true);
      try {
        const res = await axios.get(`${backendUrl}/showtime/cinema/${id}`);
        setShowtimes(res.data);
      } catch (err) {
        console.error("❌ Lỗi load lịch chiếu:", err);
        setShowtimes([]);
      } finally {
        setLoadingShowtimes(false);
      }
    };
    fetchShowtimes();
  }, [id, backendUrl]);


  useEffect(() => {
    const fetchCinema = async () => {
      try {
        const res = await axios.get(`${backendUrl}/cinema/${id}`);
        setCinema(res.data);
      } catch (err) {
        console.error("❌ Lỗi load chi tiết rạp:", err);
      }
    };
    fetchCinema();
  }, [id, backendUrl]);

  if (!cinema)
    return (
      <div className="bg-gray-900 min-h-screen flex items-center justify-center">
        <p className="text-white text-lg animate-pulse">Đang tải...</p>
      </div>
    );

  return (
    <div className="bg-gray-900 min-h-screen text-gray-100">
      <Header />
      <main className="pt-20 pb-16">
        <div className="relative h-[500px] overflow-hidden">
          {cinema.logoUrl && (
            <img
              src={`${backendUrl}${cinema.logoUrl}`}
              alt={cinema.name}
              className="w-full h-full object-cover object-center transform transition-transform duration-500 hover:scale-105"
            />
          )}
          <div className="absolute inset-0 bg-black bg-opacity-60 flex items-end">
            <div className="max-w-7xl mx-auto px-8 pb-12 w-full mb-8">
              <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-2 leading-tight drop-shadow-lg">
                {cinema.name}
              </h1>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-8 mt-[-60px] relative z-10">
          {/* Main info card */}
          <div className="bg-gray-800 p-8 md:p-10 rounded-3xl shadow-2xl backdrop-blur-sm bg-opacity-80 border border-gray-700">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white border-b border-gray-700 pb-4">
              Thông tin chi tiết rạp
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-lg">
              <div className="flex items-center space-x-4 bg-gray-700 p-4 rounded-xl transition-transform hover:scale-105 duration-300 ease-in-out">
                <FaMapMarkerAlt className="text-purple-400 text-2xl" />
                <div>
                  <p className="font-semibold text-gray-300">Địa chỉ</p>
                  <p className="text-gray-400">{cinema.location}</p>
                </div>
              </div>
              <div className="flex items-center space-x-4 bg-gray-700 p-4 rounded-xl transition-transform hover:scale-105 duration-300 ease-in-out">
                <FaPhoneAlt className="text-purple-400 text-2xl" />
                <div>
                  <p className="font-semibold text-gray-300">Điện thoại</p>
                  <p className="text-gray-400">{cinema.phone}</p>
                </div>
              </div>
              <div className="flex items-center space-x-4 bg-gray-700 p-4 rounded-xl transition-transform hover:scale-105 duration-300 ease-in-out">
                <FaClock className="text-purple-400 text-2xl" />
                <div>
                  <p className="font-semibold text-gray-300">Giờ mở cửa</p>
                  <p className="text-gray-400">{cinema.openHours}</p>
                </div>
              </div>
            </div>
          </div>
          {/* You can add more sections here */}
          <div className="mt-12 bg-gray-800 p-8 rounded-3xl shadow-2xl border border-gray-700">
            <h3 className="text-2xl font-bold text-white mb-4">
              Giới thiệu về rạp
            </h3>
            <p className="text-gray-400 leading-relaxed text-lg">
              {/* This is a placeholder for a description field that might be added to the cinema object */}
              Tọa lạc tại trung tâm thành phố, {cinema.name} mang đến trải
              nghiệm xem phim đẳng cấp với hệ thống âm thanh vòm sống động và
              màn hình sắc nét. Rạp phim được thiết kế hiện đại, sang trọng, là
              địa điểm lý tưởng để bạn và gia đình, bạn bè cùng thưởng thức
              những bộ phim bom tấn mới nhất.
            </p>
            <button className="mt-6 inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-full shadow-sm text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 transition-colors duration-300">
              Xem lịch chiếu ngay
              <FaArrowRight className="ml-2 -mr-1 text-sm" />
            </button>
            <div className="mt-12">
              <h3 className="text-2xl font-bold text-white mb-6">🎬 Lịch chiếu</h3>
              {loadingShowtimes ? (
                <p className="text-gray-400 text-center animate-pulse">Đang tải lịch chiếu...</p>
              ) : (
                <ShowtimeList showtimes={showtimes} groupBy="movie"/>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CinemaDetail;