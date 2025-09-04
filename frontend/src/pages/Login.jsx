import React, { useContext, useState } from 'react';
import axios from 'axios';
import { AppContent } from '../context/AppContext';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useNavigate, Link } from 'react-router-dom';
import { FaUser, FaLock, FaEye, FaEyeSlash, FaCheck, FaGoogle, FaFacebookF, FaSignInAlt, FaTimesCircle } from 'react-icons/fa';

const Login = () => {
    const { backendUrl, saveLoginData } = useContext(AppContent);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const { data } = await axios.post(
                `${backendUrl}/auth/login`,
                { username, password },
                { withCredentials: true }
            );

            if (data.success) {
                saveLoginData(data.user);
                navigate("/");
            } else {
                setError(data.message || "Đăng nhập thất bại");
            }
        } catch (err) {
            setError(err.response?.data?.message || "Đăng nhập thất bại. Vui lòng kiểm tra lại tên tài khoản và mật khẩu.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-gray-950 min-h-screen text-gray-100">
            <Header />
            <main className="flex items-center justify-center px-4 py-16 pt-32">
                <div className="w-full max-w-lg">
                    <div className="bg-gray-900 rounded-2xl p-8 md:p-12 shadow-2xl border border-gray-700">
                        <div className="text-center mb-8">
                            <h2 className="text-4xl font-extrabold text-white mb-2">Đăng nhập</h2>
                            <p className="text-gray-400">Chào mừng bạn quay trở lại CineFlex</p>
                        </div>

                        <form className="space-y-6" onSubmit={handleLogin}>
                            {error && (
                                <div className="bg-red-500/20 text-red-400 p-4 rounded-lg flex items-center gap-2">
                                    <FaTimesCircle className="text-xl" />
                                    <span>{error}</span>
                                </div>
                            )}

                            {/* Username Input */}
                            <div>
                                <label htmlFor="username" className="block text-sm font-medium text-gray-300 mb-1">
                                    Tên tài khoản
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-purple-400">
                                        <FaUser />
                                    </div>
                                    <input
                                        type="text"
                                        id="username"
                                        placeholder="Nhập tên tài khoản"
                                        className="w-full pl-10 pr-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-sm text-gray-200 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-colors"
                                        required
                                        value={username}
                                        onChange={(e) => setUsername(e.target.value)}
                                    />
                                </div>
                            </div>

                            {/* Password Input */}
                            <div>
                                <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-1">
                                    Mật khẩu
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-purple-400">
                                        <FaLock />
                                    </div>
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        id="password"
                                        placeholder="Nhập mật khẩu"
                                        className="w-full pl-10 pr-12 py-3 bg-gray-700 border border-gray-600 rounded-lg text-sm text-gray-200 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-colors"
                                        required
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-purple-400 transition-colors"
                                    >
                                        {showPassword ? <FaEyeSlash /> : <FaEye />}
                                    </button>
                                </div>
                            </div>

                            {/* Remember me & Forgot password */}
                            <div className="flex items-center justify-between text-sm">
                                <div className="flex items-center">
                                    <input
                                        id="remember"
                                        name="remember"
                                        type="checkbox"
                                        className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-600 rounded"
                                    />
                                    <label htmlFor="remember" className="ml-2 block text-gray-400">
                                        Ghi nhớ đăng nhập
                                    </label>
                                </div>
                                <a href="#" className="font-medium text-purple-400 hover:text-purple-300 transition-colors">
                                    Quên mật khẩu?
                                </a>
                            </div>

                            {/* Login Button */}
                            <button
                                type="submit"
                                className="w-full bg-purple-600 text-white py-3 px-4 rounded-xl font-bold text-lg hover:bg-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center gap-2"
                                disabled={loading}
                            >
                                <FaSignInAlt />
                                {loading ? 'Đang đăng nhập...' : 'Đăng nhập'}
                            </button>
                        </form>

                        {/* Divider */}
                        <div className="mt-8 mb-6">
                            <div className="relative">
                                <div className="absolute inset-0 flex items-center">
                                    <div className="w-full border-t border-gray-700"></div>
                                </div>
                                <div className="relative flex justify-center text-sm">
                                    <span className="px-4 bg-gray-900 text-gray-400">Hoặc</span>
                                </div>
                            </div>
                        </div>

                        {/* Social Login Buttons */}
                        <div className="space-y-3">
                            <button className="w-full flex items-center justify-center px-4 py-3 border border-gray-700 rounded-xl bg-gray-800 text-gray-200 hover:bg-gray-700 transition-colors">
                                <FaGoogle className="text-red-500 mr-3" />
                                Đăng nhập với Google
                            </button>
                            <button className="w-full flex items-center justify-center px-4 py-3 border border-gray-700 rounded-xl bg-gray-800 text-gray-200 hover:bg-gray-700 transition-colors">
                                <FaFacebookF className="text-blue-500 mr-3" />
                                Đăng nhập với Facebook
                            </button>
                        </div>

                        {/* Register Link */}
                        <div className="mt-8 text-center">
                            <p className="text-gray-400">
                                Chưa có tài khoản?
                                <Link to="/register" className="text-purple-400 hover:text-purple-300 font-medium transition-colors ml-1">
                                    Đăng ký ngay
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default Login;