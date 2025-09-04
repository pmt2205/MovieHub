import React, { useContext, useState } from 'react';
import { AppContent } from '../context/AppContext';
import ProgressBar from './ProgressBar';
import { FaUserCircle, FaHome, FaFilm, FaCalendarAlt, FaStar, FaStore, FaSignInAlt, FaSignOutAlt, FaChevronDown } from 'react-icons/fa';

const Header = () => {
  const { user, loading, logout } = useContext(AppContent);
  const { backendUrl } = useContext(AppContent);
  const [showDropdown, setShowDropdown] = useState(false);

  const handleLogout = () => {
    logout();
    setShowDropdown(false);
  };

  return (
    <>
      <ProgressBar loading={loading} />
      <header className="fixed top-0 left-0 right-0 z-50 bg-gray-900/50 backdrop-blur-xl transition-all duration-300 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center">
              <a href="/" className="text-3xl font-extrabold text-purple-400 font-['Pacifico']">
                CineFlex
              </a>
            </div>

            {/* Navigation Links */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="/" className="nav-link text-gray-300 hover:text-purple-400 transition-colors flex items-center gap-2">
                <FaHome /> Trang chủ
              </a>
              <a href="/SearchMovie" className="nav-link text-gray-300 hover:text-purple-400 transition-colors flex items-center gap-2">
                <FaFilm /> Phim đang chiếu
              </a>
              <a href="/SearchCinema" className="nav-link text-gray-300 hover:text-purple-400 transition-colors flex items-center gap-2">
                <FaStore /> Rạp chiếu
              </a>
              <a href="#" className="nav-link text-gray-300 hover:text-purple-400 transition-colors flex items-center gap-2">
                <FaStar /> Khuyến mãi
              </a>
            </nav>

            {/* User/Auth Section */}
            <div className="flex items-center space-x-4 relative">
              {loading ? (
                <div className="w-28 h-10 bg-gray-700 rounded-full animate-pulse"></div>
              ) : !user ? (
                <a
                  href="/login"
                  className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-full whitespace-nowrap transition-all duration-300 transform hover:scale-105 font-semibold flex items-center gap-2"
                >
                  <FaSignInAlt /> Đăng nhập
                </a>
              ) : (
                <div className="relative">
                  <button
                    onClick={() => setShowDropdown(prev => !prev)}
                    className="flex items-center gap-2 text-gray-200 hover:text-white transition-colors"
                  >
                    <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-transparent hover:border-purple-400 transition-colors">
                      <img
                        src={`${backendUrl}${user.avatar}`}
                        alt="avatar"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="hidden md:inline-block font-medium">{user.fullName || user.username}</span>
                    <FaChevronDown className={`text-sm transform transition-transform ${showDropdown ? 'rotate-180' : 'rotate-0'}`} />
                  </button>

                  {showDropdown && (
                    <div className="absolute right-0 mt-2 w-48 bg-gray-800 rounded-xl shadow-xl border border-gray-700 overflow-hidden z-50 animate-fade-in-down">
                      <div className="px-4 py-3 border-b border-gray-700">
                        <p className="text-sm font-semibold text-white">{user.fullName || user.username}</p>
                        <p className="text-xs text-gray-400 truncate">{user.email}</p>
                      </div>
                      <a
                        href="/profile"
                        className="w-full text-left px-4 py-3 hover:bg-gray-700 text-sm text-gray-200 flex items-center gap-3 transition-colors"
                      >
                        <FaUserCircle /> Tài khoản của tôi
                      </a>
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-3 hover:bg-gray-700 text-sm text-gray-200 flex items-center gap-3 transition-colors border-t border-gray-700"
                      >
                        <FaSignOutAlt /> Đăng xuất
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;