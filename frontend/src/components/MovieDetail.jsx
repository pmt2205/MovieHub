import React, { useEffect, useState, useContext } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { AppContent } from '../context/AppContext';
import Header from './Header';
import Footer from './Footer';
import ShowtimeList from './ShowtimeList';
import { FaUser, FaClock, FaCalendarAlt, FaTicketAlt } from 'react-icons/fa';

const MovieDetail = () => {
    const { id } = useParams();
    const { backendUrl } = useContext(AppContent);
    const [movie, setMovie] = useState(null);
    const [showtimes, setShowtimes] = useState([]);

    useEffect(() => {
        const fetchMovieAndShowtimes = async () => {
            try {
                const movieRes = await axios.get(`${backendUrl}/movie/${id}`);
                setMovie(movieRes.data);

                const showtimeRes = await axios.get(`${backendUrl}/showtime/movie/${id}`);
                setShowtimes(showtimeRes.data);
            } catch (err) {
                console.error("Lỗi khi fetch dữ liệu:", err);
            }
        };
        fetchMovieAndShowtimes();
    }, [id, backendUrl]);

    if (!movie) return <div className="bg-gray-900 min-h-screen flex items-center justify-center"><p className="text-white text-lg animate-pulse">Đang tải...</p></div>;

    return (
        <div className="bg-gray-900 min-h-screen text-gray-100">
            <Header />

            <section className="relative pt-20 pb-16">
                <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${backendUrl}${movie.posterUrl})`, filter: 'brightness(30%)' }}></div>
                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                        <div className="lg:col-span-1">
                            <div className="lg:sticky top-24">
                                <img
                                    src={`${backendUrl}${movie.posterUrl}`}
                                    alt={movie.title}
                                    className="w-full rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-300"
                                />
                            </div>
                        </div>

                        <div className="lg:col-span-2 space-y-10">
                            <div className="space-y-4">
                                <h1 className="text-5xl md:text-6xl font-extrabold text-white leading-tight">{movie.title}</h1>
                                <p className="text-gray-400 text-lg md:text-xl">{movie.description}</p>
                            </div>

                            <div className="bg-gray-800 p-8 rounded-2xl shadow-lg border border-gray-700">
                                <h2 className="text-2xl font-bold mb-6 text-purple-400">Thông tin phim</h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-base">
                                    <div className="flex items-center space-x-4">
                                        <FaTicketAlt className="text-purple-400 text-3xl" />
                                        <div>
                                            <p className="font-semibold text-gray-300">Thể loại</p>
                                            <p className="text-white">{movie.genre?.join(', ')}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-4">
                                        <FaClock className="text-purple-400 text-3xl" />
                                        <div>
                                            <p className="font-semibold text-gray-300">Thời lượng</p>
                                            <p className="text-white">{movie.duration} phút</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-4">
                                        <FaUser className="text-purple-400 text-3xl" />
                                        <div>
                                            <p className="font-semibold text-gray-300">Đạo diễn</p>
                                            <p className="text-white">{movie.director}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-4">
                                        <FaCalendarAlt className="text-purple-400 text-3xl" />
                                        <div>
                                            <p className="font-semibold text-gray-300">Khởi chiếu</p>
                                            <p className="text-white">{new Date(movie.releaseDate).toLocaleDateString()}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-gray-800 p-8 rounded-2xl shadow-lg border border-gray-700">
                                <h2 className="text-2xl font-bold mb-6 text-purple-400">Diễn viên chính</h2>
                                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                                    {movie.cast?.map((actor, index) => (
                                        <div key={index} className="text-center group">
                                            <div className="relative w-24 h-24 mx-auto mb-2 rounded-full overflow-hidden border-2 border-transparent group-hover:border-purple-500 transition-colors duration-300">
                                                <img
                                                    src={`https://readdy.ai/api/search-image?query=${encodeURIComponent(
                                                        actor + ' actor professional headshot clean background'
                                                    )}&width=150&height=150&orientation=squarish`}
                                                    alt={actor}
                                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-300"
                                                />
                                            </div>
                                            <h4 className="font-semibold text-gray-300 text-sm group-hover:text-white transition-colors duration-300">{actor}</h4>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <ShowtimeList showtimes={showtimes} groupBy='cinema' />

            <Footer />
        </div>
    );
};

export default MovieDetail;