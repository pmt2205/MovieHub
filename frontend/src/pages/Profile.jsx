import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AppContent } from "../context/AppContext";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { FaEnvelope, FaUserCircle, FaEdit, FaLock, FaHistory, FaCheckCircle, FaTimesCircle, FaCalendarAlt, FaTicketAlt, FaInfoCircle } from 'react-icons/fa';
import InputField from "../components/InputField"; // Assuming you have this component
import FileInputField from "../components/FileInputField"; // Assuming you have this component

const Profile = () => {
  const { backendUrl, user, logout } = useContext(AppContent);
  const [profile, setProfile] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [form, setForm] = useState({});
  const [passwordForm, setPasswordForm] = useState({ oldPassword: "", newPassword: "" });
  const [activeTab, setActiveTab] = useState("edit");
  const [message, setMessage] = useState({ type: "", text: "" });

  useEffect(() => {
    if (user) {
      fetchProfile();
      fetchBookings();
    }
  }, [user, backendUrl]);

  const fetchProfile = async () => {
    try {
      const res = await axios.get(`${backendUrl}/auth/profile`, { withCredentials: true });
      setProfile(res.data.user);
      setForm(res.data.user);
    } catch (err) {
      console.error("Lỗi khi lấy thông tin người dùng:", err.response?.data || err.message);
      setMessage({ type: "error", text: "Không thể tải thông tin cá nhân. Vui lòng đăng nhập lại." });
      // Gần đúng thì người dùng sẽ logout nếu token hết hạn
    }
  };

  const fetchBookings = async () => {
    try {
      const res = await axios.get(`${backendUrl}/auth/booking`, { withCredentials: true });
      setBookings(res.data.bookings);
    } catch (err) {
      console.error("Lỗi khi lấy lịch sử đặt vé:", err.response?.data || err.message);
    }
  };

  const handleSave = async () => {
    try {
      const formData = new FormData();
      formData.append("name", form.name);
      formData.append("email", form.email);
      formData.append("phone", form.phone);

      if (form.avatar instanceof File) {
        formData.append("avatar", form.avatar);
      }

      const res = await axios.put(`${backendUrl}/auth/profile`, formData, {
        withCredentials: true,
        headers: { "Content-Type": "multipart/form-data" },
      });

      setProfile(res.data.user);
      setMessage({ type: "success", text: "Cập nhật thông tin thành công!" });
    } catch (err) {
      console.error("❌ Lỗi update:", err.response?.data || err.message);
      setMessage({ type: "error", text: err.response?.data?.message || "Cập nhật thất bại." });
    }
  };

  const handleChangePassword = async () => {
    try {
      const res = await axios.put(`${backendUrl}/auth/password`, passwordForm, { withCredentials: true });
      setMessage({ type: "success", text: res.data.message });
      setPasswordForm({ oldPassword: "", newPassword: "" });
    } catch (err) {
      console.error("❌ Lỗi đổi mật khẩu:", err.response?.data || err.message);
      setMessage({ type: "error", text: err.response?.data?.message || "Đổi mật khẩu thất bại." });
    }
  };

  if (!profile) return <div className="min-h-screen bg-gray-950 text-gray-400 flex items-center justify-center text-lg animate-pulse">Đang tải...</div>;

  return (
    <div className="bg-gray-950 min-h-screen text-gray-100">
      <Header />
      <main className="max-w-5xl mx-auto pt-24 px-6 pb-16">
        <h1 className="text-4xl font-extrabold mb-8 text-white">Trang cá nhân</h1>

        {/* Box hiển thị thông tin */}
        <div className="bg-gray-900 p-8 rounded-2xl mb-8 flex flex-col sm:flex-row items-center gap-6 shadow-lg border border-gray-800">
          <img
            src={`${backendUrl}${profile.avatar}`}
            alt="avatar"
            className="w-28 h-28 rounded-full object-cover border-4 border-purple-600"
          />
          <div className="text-center sm:text-left">
            <p className="text-2xl font-bold text-white">{profile.name}</p>
            <p className="text-gray-400 mt-1">@{profile.username}</p>
            <p className="text-gray-300 mt-2 flex items-center gap-2"><FaEnvelope /> {profile.email}</p>
            <p className="text-gray-300 flex items-center gap-2"><FaInfoCircle /> {profile.phone}</p>
          </div>
        </div>

        {/* Box tab */}
        <div className="bg-gray-900 p-6 rounded-2xl shadow-lg border border-gray-800">
          {/* Tab header */}
          <div className="flex space-x-2 sm:space-x-4 mb-6 border-b border-gray-700 overflow-x-auto pb-2">
            <button
              className={`px-4 py-2 flex items-center gap-2 transition-colors ${activeTab === "edit" ? "text-purple-400 border-b-2 border-purple-500 font-bold" : "text-gray-400 hover:text-purple-400"}`}
              onClick={() => { setActiveTab("edit"); setMessage({ type: "", text: "" }); }}
            >
              <FaEdit /> Chỉnh sửa
            </button>
            <button
              className={`px-4 py-2 flex items-center gap-2 transition-colors ${activeTab === "password" ? "text-purple-400 border-b-2 border-purple-500 font-bold" : "text-gray-400 hover:text-purple-400"}`}
              onClick={() => { setActiveTab("password"); setMessage({ type: "", text: "" }); }}
            >
              <FaLock /> Đổi mật khẩu
            </button>
            <button
              className={`px-4 py-2 flex items-center gap-2 transition-colors ${activeTab === "bookings" ? "text-purple-400 border-b-2 border-purple-500 font-bold" : "text-gray-400 hover:text-purple-400"}`}
              onClick={() => { setActiveTab("bookings"); setMessage({ type: "", text: "" }); }}
            >
              <FaHistory /> Vé đã đặt
            </button>
          </div>

          {/* Message bar */}
          {message.text && (
            <div className={`p-4 rounded-lg mb-4 flex items-center gap-2 ${message.type === 'success' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
              {message.type === 'success' ? <FaCheckCircle /> : <FaTimesCircle />}
              <span>{message.text}</span>
            </div>
          )}

          {/* Tab content */}
          {activeTab === "edit" && (
            <div className="space-y-4">
              <InputField
                label="Họ tên"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
              />
              <InputField
                label="Email"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
              />
              <InputField
                label="Số điện thoại"
                value={form.phone}
                onChange={e => setForm({ ...form, phone: e.target.value })}
              />
              <FileInputField
                label="Ảnh đại diện mới"
                onChange={e => setForm({ ...form, avatar: e.target.files[0] })}
              />
              <button
                className="bg-purple-600 hover:bg-purple-700 px-6 py-2 rounded-xl text-white font-semibold transition-colors"
                onClick={handleSave}
              >
                Lưu thay đổi
              </button>
            </div>
          )}

          {activeTab === "password" && (
            <div className="space-y-4">
              <InputField
                label="Mật khẩu cũ"
                type="password"
                value={passwordForm.oldPassword}
                onChange={e => setPasswordForm({ ...passwordForm, oldPassword: e.target.value })}
              />
              <InputField
                label="Mật khẩu mới"
                type="password"
                value={passwordForm.newPassword}
                onChange={e => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
              />
              <button
                className="bg-purple-600 hover:bg-purple-700 px-6 py-2 rounded-xl text-white font-semibold transition-colors"
                onClick={handleChangePassword}
              >
                Đổi mật khẩu
              </button>
            </div>
          )}

          {activeTab === "bookings" && (
            <div className="space-y-4">
              {bookings.length === 0 ? (
                <p className="text-gray-400 text-center">Bạn chưa đặt vé nào.</p>
              ) : (
                <ul className="space-y-4">
                  {bookings.map(b => (
                    <li key={b._id} className="bg-gray-800 p-5 rounded-lg border border-gray-700 transition-transform hover:scale-105">
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
                        <div>
                          <p className="text-lg font-bold text-white flex items-center gap-2">
                            <FaTicketAlt /> {b.showtime?.movie?.title}
                          </p>
                          <p className="text-sm text-gray-400 mt-1">
                            <FaInfoCircle className="inline-block mr-1" />
                            Rạp: {b.showtime?.cinema?.name} - Phòng: {b.showtime?.room}
                          </p>
                        </div>
                        <span className={`text-sm font-semibold px-3 py-1 rounded-full mt-2 sm:mt-0 ${b.status === 'paid' ? 'bg-green-600/30 text-green-400' : 'bg-red-600/30 text-red-400'}`}>
                          {b.status === 'paid' ? 'Đã thanh toán' : 'Chưa thanh toán'}
                        </span>
                      </div>
                      <div className="mt-3 text-sm text-gray-300 space-y-1">
                        <p>
                          <span className="font-semibold">Ghế:</span> {b.seats.join(", ")}
                        </p>
                        <p className="flex items-center gap-2">
                          <FaCalendarAlt />
                          <span className="font-semibold">Thời gian:</span> {new Date(b.showtime?.startTime).toLocaleString('vi-VN')}
                        </p>
                        <p className="text-lg font-bold text-purple-400 mt-2">
                          Tổng tiền: {b.totalPrice?.toLocaleString()} đ
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Profile;