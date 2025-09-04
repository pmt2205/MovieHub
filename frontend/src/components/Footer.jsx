import React from 'react'

const Footer = () => {
  return (
    <footer className="border-t border-slate-700 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-['Pacifico'] text-primary mb-4">
              CinemaHub
            </h3>
            <p className="text-slate-400 mb-4">
              Nền tảng đặt vé và xem phim trực tuyến hàng đầu Việt Nam
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-slate-400 hover:text-primary transition-colors"
              >
                <div className="w-6 h-6 flex items-center justify-center">
                  <i className="ri-facebook-fill"></i>
                </div>
              </a>
              <a
                href="#"
                className="text-slate-400 hover:text-primary transition-colors"
              >
                <div className="w-6 h-6 flex items-center justify-center">
                  <i className="ri-twitter-fill"></i>
                </div>
              </a>
              <a
                href="#"
                className="text-slate-400 hover:text-primary transition-colors"
              >
                <div className="w-6 h-6 flex items-center justify-center">
                  <i className="ri-instagram-fill"></i>
                </div>
              </a>
              <a
                href="#"
                className="text-slate-400 hover:text-primary transition-colors"
              >
                <div className="w-6 h-6 flex items-center justify-center">
                  <i className="ri-youtube-fill"></i>
                </div>
              </a>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Liên kết nhanh</h4>
            <ul className="space-y-2 text-slate-400">
              <li>
                <a href="#" className="hover:text-primary transition-colors"
                  >Phim đang chiếu</a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors"
                  >Phim sắp chiếu</a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors"
                  >Xem phim online</a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors"
                  >Khuyến mãi</a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Hỗ trợ</h4>
            <ul className="space-y-2 text-slate-400">
              <li>
                <a href="#" className="hover:text-primary transition-colors"
                  >Trung tâm trợ giúp</a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors"
                  >Liên hệ</a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors"
                  >Điều khoản sử dụng</a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors"
                  >Chính sách bảo mật</a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Liên hệ</h4>
            <ul className="space-y-2 text-slate-400">
              <li className="flex items-center space-x-2">
                <div className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-phone-line"></i>
                </div>
                <span>1900 1234</span>
              </li>
              <li className="flex items-center space-x-2">
                <div className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-mail-line"></i>
                </div>
                <span>support@cinemahub.vn</span>
              </li>
              <li className="flex items-center space-x-2">
                <div className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-map-pin-line"></i>
                </div>
                <span>123 Nguyễn Huệ, Q1, TP.HCM</span>
              </li>
            </ul>
          </div>
        </div>
        <div
          className="border-t border-slate-700 mt-8 pt-8 text-center text-slate-400"
        >
          <p>&copy; 2024 CinemaHub. Tất cả quyền được bảo lưu.</p>
        </div>
      </div>
    </footer>
  )
}
    
export default Footer
