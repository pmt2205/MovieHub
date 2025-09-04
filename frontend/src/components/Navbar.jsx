import React, { useEffect, useState } from 'react';
import { FaPlay, FaTicketAlt, FaStar, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const Navbar = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: 'Avengers: Endgame',
      genre: 'Hành động',
      duration: '181 phút',
      rating: 4.5,
      description: 'Cuộc chiến cuối cùng của các siêu anh hùng để cứu vũ trụ khỏi sự hủy diệt.',
      image: '/1.jpg'   // 👈 ảnh trong public/upload
    },
    {
      title: 'The Conjuring 3',
      genre: 'Kinh dị',
      duration: '112 phút',
      rating: 4.2,
      description: 'Ed và Lorraine Warren đối mặt với một trong những vụ án kinh hoàng nhất trong sự nghiệp.',
      image: '/1.jpg'
    },
    {
      title: 'Crazy Rich Asians',
      genre: 'Hài hước',
      duration: '120 phút',
      rating: 4.8,
      description: 'Một câu chuyện tình yêu hiện đại về cô gái Mỹ gốc Á và anh chàng siêu giàu Singapore.',
      image: '/1.jpg'
    },
  ];


  const totalSlides = slides.length;

  useEffect(() => {
    const autoSlide = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 5000);
    return () => clearInterval(autoSlide);
  }, [totalSlides]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % totalSlides);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);

  return (
    <section className="relative h-screen overflow-hidden">
      <div className="relative w-full h-full">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out 
            ${index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
            style={{
              backgroundImage: `url(${slide.image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            {/* overlay đen mờ */}
            <div className="absolute inset-0 bg-black bg-opacity-60"></div>

            {/* Nội dung */}
            <div className="relative z-10 h-full flex items-center text-white">
              <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
                <div className="max-w-2xl">
                  <h2 className="text-5xl md:text-7xl font-extrabold mb-4 leading-tight drop-shadow-md">
                    {slide.title}
                  </h2>
                  <div className="flex items-center space-x-4 mb-4">
                    <span className="bg-purple-600 px-3 py-1 rounded-full text-sm font-semibold">
                      {slide.genre}
                    </span>
                    <span className="text-gray-300">{slide.duration}</span>
                    <div className="flex items-center text-yellow-400">
                      {[...Array(Math.floor(slide.rating))].map((_, i) => (
                        <FaStar key={i} />
                      ))}
                      <span className="text-sm text-gray-300 ml-2">{slide.rating}/5</span>
                    </div>
                  </div>
                  <p className="text-lg text-gray-200 mb-8 leading-relaxed drop-shadow-sm">
                    {slide.description}
                  </p>
                  <div className="flex space-x-4">
                    <button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-full transition-all duration-300 transform hover:scale-105 font-semibold flex items-center gap-2 shadow-lg">
                      <FaPlay /> Xem trailer
                    </button>
                    <button className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 px-8 py-3 rounded-full transition-all duration-300 transform hover:scale-105 font-semibold flex items-center gap-2 shadow-lg">
                      <FaTicketAlt /> Đặt vé ngay
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Nút chuyển */}
      <button
        onClick={prevSlide}
        className="absolute left-6 top-1/2 transform -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center bg-black bg-opacity-40 hover:bg-opacity-70 rounded-full transition-all duration-300 text-white"
      >
        <FaChevronLeft />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-6 top-1/2 transform -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center bg-black bg-opacity-40 hover:bg-opacity-70 rounded-full transition-all duration-300 text-white"
      >
        <FaChevronRight />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 
              ${index === currentSlide ? 'bg-white scale-150' : 'bg-gray-400 opacity-50'}`}
          ></button>
        ))}
      </div>
    </section>
  );
};

export default Navbar;
