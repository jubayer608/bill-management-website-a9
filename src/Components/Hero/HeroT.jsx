import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { Autoplay } from 'swiper/modules';

const HeroT = () => {
  const companies = [
    {
      name: 'Amar Bill',
      img: 'https://i.ibb.co/B2rX7pZ1/bill.png',
      description: 'Amar Bill is your one-stop solution for paying all utility bills easily and securely. Enjoy seamless payments anytime, anywhere.',
    },
    {
      name: 'DESCO',
      img: 'https://www.shokalshondha.com/wp-content/uploads/elementor/thumbs/ss-Dhaka-washa-290524-qovm1728bgw904khagr5624jqms06e96gczqnq4aoo.jpg',
      description: 'DESCO provides electricity distribution services in Dhaka city and ensures reliable power supply for residents and businesses.',
    },
    {
      name: 'NESCO',
      img: 'https://upload.wikimedia.org/wikipedia/en/e/e0/NESCO_logo.png',
      description: 'NESCO is a trusted name for electricity distribution in northern Bangladesh, focusing on uninterrupted service and customer satisfaction.',
    },
    {
      name: 'WASA',
      img: 'https://upload.wikimedia.org/wikipedia/en/7/70/WASA_logo.png',
      description: 'Dhaka WASA supplies clean and safe drinking water and handles sewage management to ensure public health and hygiene.',
    },
    {
      name: 'TITAS',
      img: 'https://upload.wikimedia.org/wikipedia/en/5/55/TITAS_Gas_Logo.png',
      description: 'TITAS Gas is the largest gas distribution company in Bangladesh, delivering natural gas to homes and industries.',
    },
    {
      name: 'BTCL',
      img: 'https://upload.wikimedia.org/wikipedia/en/2/2e/BTCL_logo.png',
      description: 'BTCL offers telecommunication services across Bangladesh, including landline, internet, and data solutions.',
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="bg-gradient-to-br from-blue-100 via-white to-indigo-100 py-16 h-96 flex flex-col lg:flex-row items-center justify-center gap-10 px-6">
      {/* Left: Company Info */}
      <div className="max-w-lg text-center lg:text-left">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-6">
          {companies[activeIndex].name}
        </h1>
        <p className="text-gray-700 text-lg mb-8">{companies[activeIndex].description}</p>
        <a href="#_" class="relative inline-flex items-center justify-center p-4 px-6 py-3 overflow-hidden font-medium text-indigo-600 transition duration-300 ease-out border-2 border-purple-500 rounded-full shadow-md group">
     <span class="absolute inset-0 flex items-center justify-center w-full h-full text-white duration-300 -translate-x-full bg-purple-500 group-hover:translate-x-0 ease">
         <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
     </span>
     <span class="absolute flex items-center justify-center w-full h-full text-purple-500 transition-all duration-300 transform group-hover:translate-x-full ease">Go to Bill</span>
     <span class="relative invisible">Button Text</span>
 </a>
      </div>

      {/* Right: Company Image Slider */}
      <div className="max-w-md w-full">
        <Swiper
          modules={[Autoplay]}
          slidesPerView={1}
          autoplay={{ delay: 3000 }}
          loop
          onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
          className="rounded-lg shadow-lg bg-white p-4"
        >
          {companies.map((company, idx) => (
            <SwiperSlide key={idx} className="flex flex-col items-center justify-center">
              <img
                src={company.img}
                alt={company.name}
                className="w-full h-70 object-contain"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default HeroT;
