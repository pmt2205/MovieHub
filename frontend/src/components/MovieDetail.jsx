import React, { useEffect, useState, useContext } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { AppContent } from '../context/AppContext';
import Header from './Header';
import Footer from './Footer';
import ShowtimeList from './ShowtimeList';
import { FaUser, FaClock, FaCalendarAlt, FaTicketAlt, FaStar } from 'react-icons/fa';

const MovieDetail = () => {
    const { id } = useParams();
    const { backendUrl } = useContext(AppContent);
    const [movie, setMovie] = useState(null);
    const [showtimes, setShowtimes] = useState([]);
    const [reviews, setReviews] = useState([]);
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState("");

    // lấy phim + suất chiếu
    useEffect(() => {
        const fetchMovieAndShowtimes = async () => {
            try {
                const movieRes = await axios.get(`${backendUrl}/movie/${id}`, { withCredentials: true });
                setMovie(movieRes.data);

                const showtimeRes = await axios.get(`${backendUrl}/showtime/movie/${id}`, { withCredentials: true });
                setShowtimes(showtimeRes.data);
            } catch (err) {
                console.error("Lỗi khi fetch dữ liệu:", err);
            }
        };
        fetchMovieAndShowtimes();
    }, [id, backendUrl]);

    // lấy review
    useEffect(() => {
        const fetchReviews = async () => {
            try {
                const res = await axios.get(`${backendUrl}/review/${id}`, { withCredentials: true });
                setReviews(res.data.reviews);
            } catch (err) {
                console.error("Lỗi khi fetch review:", err);
            }
        };
        fetchReviews();
    }, [id, backendUrl]);

    // gửi review
    const submitReview = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post(`${backendUrl}/review`, {
                movieId: id,   // 🔑 chỉ gửi movieId
                rating,
                comment,
            }, { withCredentials: true });

            setReviews([res.data.review, ...reviews]); // thêm review mới lên đầu
            setRating(0);
            setComment("");
        } catch (err) {
            alert(err.response?.data?.message || "Lỗi khi gửi review");
        }
    };

    if (!movie) {
        return <div className="bg-gray-900 min-h-screen flex items-center justify-center">
            <p className="text-white text-lg animate-pulse">Đang tải...</p>
        </div>;
    }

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
                                                    src={`https://toppng.com/uploads/preview/shizuka-smiling-so-cute-shizuka-doraemo-11562870151vviwnmqqpl.png`}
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

            {/* REVIEW */}
            <section className="max-w-4xl mx-auto px-4 py-12">
                <h2 className="text-3xl font-bold mb-6 text-purple-400">Đánh giá của khán giả</h2>

                {/* Form review */}
                <form onSubmit={submitReview} className="mb-8 bg-gray-800 p-6 rounded-xl shadow">
                    <div className="flex items-center space-x-2 mb-4">
                        {[1, 2, 3, 4, 5].map(star => (
                            <FaStar
                                key={star}
                                className={`cursor-pointer text-2xl ${star <= rating ? "text-yellow-400" : "text-gray-500"}`}
                                onClick={() => setRating(star)}
                            />
                        ))}
                    </div>
                    <textarea
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder="Viết nhận xét..."
                        className="w-full p-3 rounded-lg bg-gray-700 text-white mb-4"
                        rows={3}
                    />
                    <button type="submit" className="px-5 py-2 bg-purple-600 rounded-lg font-semibold hover:bg-purple-700 transition">
                        Gửi đánh giá
                    </button>
                </form>

                {/* List review */}
                <div className="space-y-6">
                    {reviews.length === 0 && <p className="text-gray-400">Chưa có đánh giá nào.</p>}
                    {reviews.map((r, i) => (
                        <div key={i} className="bg-gray-800 p-4 rounded-lg shadow">
                            <div className="flex items-center space-x-3 mb-2">
                                <img
                                    src={`${backendUrl}${r.user.avatar}`}
                                    alt=""
                                    className="w-10 h-10 object-cover rounded-full"
                                />
                                <p className="font-semibold text-white">{r.user?.name}</p>
                            </div>
                            <div className="flex items-center mb-2">
                                {[1, 2, 3, 4, 5].map(star => (
                                    <FaStar key={star} className={`text-sm ${star <= r.rating ? "text-yellow-400" : "text-gray-600"}`} />
                                ))}
                            </div>
                            <p className="text-gray-300">{r.comment}</p>
                            <p className="text-xs text-gray-500 mt-2">{new Date(r.createdAt).toLocaleString()}</p>
                        </div>
                    ))}
                </div>
            </section>

            <ShowtimeList showtimes={showtimes} groupBy="cinema" />
            <Footer />
        </div>
    );
};

export default MovieDetail;
