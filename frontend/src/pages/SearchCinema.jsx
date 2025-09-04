import React, { useEffect, useState, useContext } from "react";
import Header from "../components/Header";
import axios from "axios";
import { Link } from "react-router-dom";
import { AppContent } from '../context/AppContext';

const SearchCinema = () => {
  const { backendUrl } = useContext(AppContent);
  const [cinemas, setCinemas] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchCinemas = async () => {
      try {
        const res = await axios.get("http://localhost:4000/cinema");
        setCinemas(res.data);
      } catch (err) {
        console.error("❌ Lỗi load danh sách rạp:", err);
      }
    };
    fetchCinemas();
  }, []);

  const filteredCinemas = cinemas.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <Header />
      <main className="pt-16 pb-16">
        {/* Thanh search giống movie */}
        <section className="py-12 bg-gray-800 text-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold mb-4">Danh sách rạp</h1>
              <p className="text-gray-400 text-lg">Tìm kiếm rạp chiếu phim</p>
            </div>

            <div className="flex justify-center">
              <input
                type="text"
                placeholder="Nhập tên rạp..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-96 p-3 rounded-md border border-slate-600 bg-slate-700 text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
        </section>

        {/* Danh sách rạp */}
        {/* Danh sách rạp */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-6">
            {filteredCinemas.length === 0 ? (
              <p className="text-center text-gray-500">
                Không tìm thấy rạp nào
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {filteredCinemas.map((cinema) => (
                  <Link
                    key={cinema._id}
                    to={`/cinema/${cinema._id}`}
                    className="movie-card group cursor-pointer"
                  >
                    <div className="relative overflow-hidden rounded-lg bg-white shadow hover:shadow-xl transition">
                      {/* Logo */}
                      {cinema.logoUrl && (
                        <img
                          src={`${backendUrl}${cinema.logoUrl}`}
                          alt={cinema.name}
                          className="w-full h-36 object-cover bg-gray-100 group-hover:scale-105 transition rounded-md"
                        />
                      )}

                      {/* Overlay khi hover */}
                      <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center 
                    opacity-0 group-hover:opacity-100 transition">
                        <span className="px-4 py-2 bg-primary text-white rounded-lg shadow-lg">
                          Xem chi tiết
                        </span>
                      </div>
                    </div>

                    {/* Info */}
                    <div className="mt-3">
                      <h3 className="font-semibold text-lg">{cinema.name}</h3>
                      <p className="text-slate-400 text-sm">{cinema.location}</p>
                    </div>
                  </Link>

                ))}
              </div>
            )}
          </div>
        </section>

      </main>
    </div>
  );
};

export default SearchCinema;
