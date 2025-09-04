import React, { useState, useEffect, useContext } from 'react';
import Header from '../components/Header';
import MovieCard from '../components/MovieCard';
import { AppContent } from '../context/AppContext';
import axios from 'axios';
import InputField from '../components/InputField';

const SearchMovie = () => {
  const { backendUrl } = useContext(AppContent);
  const [keyword, setKeyword] = useState('');
  const [genre, setGenre] = useState('');
  const [cinema, setCinema] = useState('');
  const [showtimes, setShowtimes] = useState([]);
  const [genres, setGenres] = useState([]);
  const [timeSlot, setTimeSlot] = useState('');
  const [loading, setLoading] = useState(false);

  // Lấy danh sách genres từ Movie
  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const res = await axios.get(`${backendUrl}/movie/genres`);
        setGenres(['Tất cả', ...res.data]);
      } catch (err) {
        console.error('Lỗi khi lấy genres:', err);
      }
    };
    fetchGenres();
  }, [backendUrl]);

  // Hàm gọi API showtime
  const fetchShowtimes = async (params = {}) => {
    setLoading(true);
    try {
      const res = await axios.get(`${backendUrl}/showtime`, {
        params: {
          title: params.keyword || keyword || undefined,
          genre: (params.genre || genre) !== 'Tất cả' ? params.genre || genre : undefined,
          cinema: params.cinema || cinema || undefined,
          timeSlot: (params.timeSlot || timeSlot) !== 'Tất cả' ? params.timeSlot || timeSlot : undefined,
        },
      });
      setShowtimes(res.data);
    } catch (err) {
      console.error('Lỗi khi lấy showtimes:', err);
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    fetchShowtimes();
  }, []);

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      fetchShowtimes({ keyword });
    }, 500);
    return () => clearTimeout(delayDebounce);
  }, [keyword]);

  const handleReset = () => {
    setKeyword('');
    setGenre('');
    setCinema('');
    setTimeSlot('');
    fetchShowtimes({ keyword: '', genre: '', cinema: '', timeSlot: '' });
  };


  return (
    <div>
      <Header />
      <main className="pt-16 pb-16">
        <section className="py-12 bg-gray-800 text-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold mb-4">Suất chiếu</h1>
              <p className="text-gray-400 text-lg">Tìm kiếm theo phim, thể loại hoặc rạp</p>
            </div>

            {/* Search phim & rạp cùng hàng */}
            <div className="flex flex-wrap gap-4 mb-8 justify-center">
              {/* Tìm phim */}
              <div className="w-72">
                <InputField
                  type="text"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  placeholder="Tìm kiếm phim..."
                />
              </div>

              {/* Tìm rạp */}
              <div className="w-72">
                <InputField
                  type="text"
                  value={cinema}
                  onChange={(e) => {
                    setCinema(e.target.value);
                    fetchShowtimes({ cinema: e.target.value });
                  }}
                  placeholder="Tên rạp..."
                />
              </div>

              {/* Dropdown Thể loại */}
              <div className="relative group">
                <button className="w-40 bg-slate-700 border border-slate-600 px-4 py-2.5 rounded-md text-sm text-slate-200 placeholder-slate-400 text-center overflow-hidden truncate focus:outline-none focus:ring-2 focus:ring-primary transition-colors">
                  {genre || 'Thể loại'}
                </button>
                <div className="absolute hidden group-hover:block mt-1 bg-slate-700 border border-slate-600 rounded-md shadow-lg z-10 w-40">
                  {genres.map((g) => (
                    <button
                      key={g}
                      onClick={() => {
                        setGenre(g);
                        fetchShowtimes({ genre: g });
                      }}
                      className="w-full text-left px-4 py-2 text-slate-200 hover:bg-slate-600"
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dropdown Khung giờ */}
              <div>
                <div className="relative group">
                  <button className="w-40 bg-slate-700 border border-slate-600 px-4 py-2.5 rounded-md text-sm text-slate-200 placeholder-slate-400 text-center overflow-hidden truncate focus:outline-none focus:ring-2 focus:ring-primary transition-colors">
                    {timeSlot
                      ? timeSlot === "morning"
                        ? "Buổi sáng"
                        : timeSlot === "afternoon"
                          ? "Buổi chiều"
                          : timeSlot === "evening"
                            ? "Buổi tối"
                            : timeSlot === "night"
                              ? "Khuya"
                              : "Tất cả"
                      : "Khung giờ"}
                  </button>
                  <div className="absolute hidden group-hover:block mt-1 bg-slate-700 border border-slate-600 rounded-md shadow-lg z-10 w-40">
                    <button
                      onClick={() => {
                        setTimeSlot("Tất cả");
                        fetchShowtimes({ timeSlot: "Tất cả" });
                      }}
                      className="w-full text-left px-4 py-2 text-slate-200 hover:bg-slate-600"
                    >
                      Tất cả
                    </button>
                    {["morning", "afternoon", "evening", "night"].map((slot) => (
                      <button
                        key={slot}
                        onClick={() => {
                          setTimeSlot(slot);
                          fetchShowtimes({ timeSlot: slot });
                        }}
                        className="w-full text-left px-4 py-2 text-slate-200 hover:bg-slate-600"
                      >
                        {slot === "morning"
                          ? "6h - 12h"
                          : slot === "afternoon"
                            ? "12h - 18h"
                            : slot === "evening"
                              ? "18h - 24h"
                              : "0h - 6h"}
                      </button>
                    ))}
                  </div>
                </div>
              </div>



              {/* Nút reset */}
              <button
                onClick={handleReset}
                className="bg-slate-700 border border-slate-600 px-4 py-2.5 rounded-md text-sm text-slate-200 hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
              >
                Đặt lại
              </button>

            </div>

          </div>
        </section>

        <section className="py-12">
          <div className="max-w-7xl mx-auto px-6">
            {loading ? (
              <p className="text-center">Đang tải suất chiếu...</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
                {showtimes.length > 0 ? (
                  showtimes.map((movie) => (
                    <MovieCard key={movie._id} movie={movie} />
                  ))

                ) : (
                  <p className="text-center text-gray-500 col-span-full">Không tìm thấy suất chiếu</p>
                )}
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

export default SearchMovie;
