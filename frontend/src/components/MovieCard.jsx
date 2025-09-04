import React, { useContext, useState } from 'react';
import { AppContent } from "../context/AppContext";
import { useNavigate } from 'react-router-dom';
import { FaStar } from 'react-icons/fa';

const MovieCard = ({ movie }) => {
    const { backendUrl } = useContext(AppContent);
    const navigate = useNavigate();
    const [showTrailer, setShowTrailer] = useState(false);
    const getEmbedUrl = (url) => {
        if (!url) return "";
        return url.replace("watch?v=", "embed/");
    };


    return (
        <>
            <div className="movie-card group cursor-pointer bg-gray-800 rounded-xl shadow-lg border border-gray-700 overflow-hidden transition-all duration-300 hover:shadow-2xl hover:border-purple-500">
                <div className="relative overflow-hidden">
                    <img
                        src={`${backendUrl}${movie.posterUrl}`}
                        alt={movie.title}
                        className="w-full h-80 object-cover object-center transition-transform group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <div className="text-center space-y-4">
                            <div className="flex items-center justify-center space-x-1 text-yellow-400">
                                <FaStar />
                                <span className="text-lg font-bold">{movie.rating || 0}</span>
                            </div>
                            <div className="flex flex-col space-y-2">
                                <button
                                    onClick={() => navigate(`/movie/${movie._id}`)}
                                    className="bg-purple-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-purple-700 transition-colors transform hover:scale-105"
                                >
                                    Chi tiết
                                </button>
                                <button
                                    onClick={() => setShowTrailer(true)}
                                    className="bg-gray-300 text-gray-800 px-6 py-3 rounded-full font-semibold hover:bg-gray-400 transition-colors transform hover:scale-105"
                                >
                                    Xem trailer
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="p-4 text-center">
                    <h3 className="font-bold text-xl text-white mb-1">{movie.title}</h3>
                    <p className="text-gray-400 text-sm">{movie.genre?.join(', ')}</p>
                </div>
            </div>

            {/* Modal Trailer */}
            {showTrailer && (
                <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
                    <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-2xl relative w-[70%] h-[70%]">
                        <button
                            onClick={() => setShowTrailer(false)}
                            className="absolute top-3 right-3 text-white text-2xl hover:text-red-400"
                        >
                            ✕
                        </button>
                        <iframe
                            src={getEmbedUrl(movie.trailerUrl)}
                            title="Trailer"
                            className="w-full h-full"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        ></iframe>

                    </div>
                </div>
            )}
        </>
    );
};

export default MovieCard;
