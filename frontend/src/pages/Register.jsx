import React, { useContext, useState } from 'react';
import axios from 'axios';
import { AppContent } from '../context/AppContext';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useNavigate, Link } from 'react-router-dom';
import InputField from '../components/InputField';
import FileInputField from '../components/FileInputField';
import { 
    FaUser, FaLock, FaUserCircle, FaEnvelope, FaPhone, FaUpload, 
    FaCheckCircle, FaTimesCircle 
} from 'react-icons/fa';

const Register = () => {
    const { backendUrl } = useContext(AppContent); // ✅ đổi setUserData → saveLoginData
    const [form, setForm] = useState({
        username: '',
        password: '',
        name: '',
        phone: '',
        email: '',
        role: 'customer',
    });
    const [avatarFile, setAvatarFile] = useState(null);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (field, value) => {
        setForm({ ...form, [field]: value });
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess('');

        try {
            const formData = new FormData();
            Object.keys(form).forEach((key) => {
                formData.append(key, form[key]);
            });
            if (avatarFile) {
                formData.append('avatar', avatarFile);
            }

            const { data } = await axios.post(
                backendUrl + '/auth/register',
                formData,
                {
                    headers: { 'Content-Type': 'multipart/form-data' } // ✅ bỏ withCredentials
                }
            );

            if (data.success) {
                setSuccess('Đăng ký thành công! Bạn sẽ được chuyển hướng đến trang đăng nhập.');
                setTimeout(() => navigate('/login'), 2000);
            } else {
                setError(data.message || 'Đăng ký thất bại.');
            }
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.message || 'Đăng ký thất bại. Vui lòng thử lại.');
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
                            <h2 className="text-4xl font-extrabold text-white mb-2">Đăng ký</h2>
                            <p className="text-gray-400">
                                Tạo tài khoản để bắt đầu sử dụng dịch vụ của CineFlex
                            </p>
                        </div>

                        <form className="space-y-6" onSubmit={handleRegister}>
                            {error && (
                                <div className="bg-red-500/20 text-red-400 p-4 rounded-lg flex items-center gap-2">
                                    <FaTimesCircle className="text-xl" />
                                    <span>{error}</span>
                                </div>
                            )}
                            {success && (
                                <div className="bg-green-500/20 text-green-400 p-4 rounded-lg flex items-center gap-2">
                                    <FaCheckCircle className="text-xl" />
                                    <span>{success}</span>
                                </div>
                            )}

                            <InputField
                                label="Tên đăng nhập"
                                value={form.username}
                                onChange={(e) => handleChange('username', e.target.value)}
                                icon={<FaUser />}
                                placeholder="Nhập tên đăng nhập"
                            />

                            <InputField
                                label="Mật khẩu"
                                type="password"
                                value={form.password}
                                onChange={(e) => handleChange('password', e.target.value)}
                                icon={<FaLock />}
                                placeholder="Nhập mật khẩu"
                            />

                            <InputField
                                label="Họ tên"
                                value={form.name}
                                onChange={(e) => handleChange('name', e.target.value)}
                                icon={<FaUserCircle />}
                                placeholder="Nhập họ tên"
                            />

                            <InputField
                                label="Email"
                                value={form.email}
                                onChange={(e) => handleChange('email', e.target.value)}
                                icon={<FaEnvelope />}
                                placeholder="Nhập địa chỉ email"
                            />

                            <InputField
                                label="Số điện thoại"
                                value={form.phone}
                                onChange={(e) => handleChange('phone', e.target.value)}
                                icon={<FaPhone />}
                                placeholder="Nhập số điện thoại"
                            />

                            <FileInputField
                                label="Ảnh đại diện"
                                onChange={(e) => setAvatarFile(e.target.files[0])}
                                icon={<FaUpload />}
                            />

                            <button
                                type="submit"
                                className="w-full bg-purple-600 text-white py-3 px-4 rounded-xl font-bold text-lg hover:bg-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
                                disabled={loading}
                            >
                                {loading ? 'Đang đăng ký...' : 'Đăng ký'}
                            </button>

                            <div className="text-center text-gray-400 text-sm">
                                Đã có tài khoản?{' '}
                                <Link
                                    to="/login"
                                    className="text-purple-400 hover:text-purple-300 font-medium transition-colors"
                                >
                                    Đăng nhập ngay
                                </Link>
                            </div>
                        </form>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default Register;
