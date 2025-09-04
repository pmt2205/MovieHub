import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Header from "../components/Header";
import axios from "axios";

const CinemaCard = () => {
  const { id } = useParams();
  const [cinema, setCinema] = useState(null);

  useEffect(() => {
    const fetchCinema = async () => {
      try {
        const res = await axios.get(`http://localhost:4000/cinema/${id}`);
        setCinema(res.data);
      } catch (err) {
        console.error("❌ Lỗi load chi tiết rạp:", err);
      }
    };
    fetchCinema();
  }, [id]);

  if (!cinema) return <p className="p-6">Đang tải...</p>;

  return (
    <div>
      <Header />
      <div className="max-w-4xl mx-auto p-6">
        <div className="flex items-center gap-6">
          {cinema.logoUrl && (
            <img
              src={cinema.logoUrl}
              alt={cinema.name}
              className="w-32 h-32 object-contain"
            />
          )}
          <div>
            <h1 className="text-3xl font-bold">{cinema.name}</h1>
            <p className="text-gray-600">{cinema.location}</p>
            <p className="text-gray-600">📞 {cinema.phone}</p>
            <p className="text-gray-600">🕒 {cinema.openHours}</p>
          </div>
        </div>

        <div className="mt-6">
          <h2 className="text-xl font-semibold mb-2">Thông tin thêm</h2>
          <p>Số phòng chiếu: {cinema.rooms}</p>
        </div>
      </div>
    </div>
  );
};

export default CinemaCard;
