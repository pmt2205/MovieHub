import React, { useEffect, useState, useContext } from 'react';
import MovieCard from './MovieCard';
import { AppContent } from '../context/AppContext';
import axios from 'axios';

const MovieList = () => {
  const { backendUrl } = useContext(AppContent);

  // State phim
  const [nowShowing, setNowShowing] = useState([]);
  const [comingSoon, setComingSoon] = useState([]);

  // State phân trang
  const [pageNow, setPageNow] = useState(0);
  const [pageSoon, setPageSoon] = useState(0);
  const pageSize = 5; // số phim mỗi trang

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const [nowRes, soonRes] = await Promise.all([
          axios.get(`${backendUrl}/showtime`),
          axios.get(`${backendUrl}/movie/coming-soon`)
        ]);
        setNowShowing(nowRes.data);
        setComingSoon(soonRes.data);
      } catch (err) {
        console.error('❌ Lỗi khi lấy danh sách phim:', err);
      }
    };

    fetchMovies();
  }, [backendUrl]);

  // Cắt danh sách theo trang
  const currentNow = nowShowing.slice(pageNow * pageSize, (pageNow + 1) * pageSize);
  const currentSoon = comingSoon.slice(pageSoon * pageSize, (pageSoon + 1) * pageSize);

  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Phim đang chiếu */}
        <h2 className="text-3xl font-bold mb-8">Phim đang chiếu</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-6">
          {currentNow.map((movie) => (
            <MovieCard key={movie._id} movie={movie} />
          ))}
        </div>
        <div className="flex justify-center gap-4 mt-8">
          <button
            onClick={() => setPageNow((p) => p - 1)}
            disabled={pageNow === 0}
            className="px-6 py-2 bg-gray-800 text-gray-300 rounded-full font-semibold transition-colors disabled:bg-gray-800 disabled:opacity-50 hover:bg-gray-700"
          >
            Trước
          </button>
          <button
            onClick={() => setPageNow((p) => p + 1)}
            disabled={(pageNow + 1) * pageSize >= nowShowing.length}
            className="px-6 py-2 bg-purple-600 text-white rounded-full font-semibold transition-colors disabled:bg-purple-600 disabled:opacity-50 hover:bg-purple-700"
          >
            Sau
          </button>
        </div>

        {/* Phim sắp chiếu */}
        <h2 className="text-3xl font-bold mb-8">Phim sắp chiếu</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-6">
          {currentSoon.map((movie) => (
            <MovieCard key={movie._id} movie={movie} />
          ))}
        </div>
        <div className="flex justify-center gap-4">
          <button
            onClick={() => setPageSoon((p) => p - 1)}
            disabled={pageSoon === 0}
            className="px-6 py-2 bg-gray-800 text-gray-300 rounded-full font-semibold transition-colors disabled:bg-gray-800 disabled:opacity-50 hover:bg-gray-700"
          >
            Trước
          </button>
          <button
            onClick={() => setPageSoon((p) => p + 1)}
            disabled={(pageSoon + 1) * pageSize >= comingSoon.length}
            className="px-6 py-2 bg-purple-600 text-white rounded-full font-semibold transition-colors disabled:bg-purple-600 disabled:opacity-50 hover:bg-purple-700"
          >
            Sau
          </button>
        </div>

      </div>
    </section>
  );
};

export default MovieList;
