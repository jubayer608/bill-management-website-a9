import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation, Autoplay } from 'swiper/modules';
import { Link } from 'react-router';

const HeroCard = () => {
  const slides = [
    {
      id: 1,
      title: 'Pay Electricity & Gas Bills Instantly',
      description: 'DESCO, NESCO, TITAS payments now at your fingertips. Fast & reliable service.',
      image: 'https://i.ibb.co.com/LdJQtg8d/pay-goods-by-credit-card-through-smartphone-coffee-shop.jpg',
    },
    {
      id: 2,
      title: 'Water & Internet Bill Payments',
      description: 'WASA and broadband payments managed smoothly and securely.',
      image: 'https://i.ibb.co.com/W4LgxsC7/front-view-man-shopping-online-using-tablet-credit-card.jpg',
    },
    {
      id: 3,
      title: 'Secure & Instant Transactions',
      description: 'All your payments are encrypted and confirmed instantly.',
      image: 'https://i.ibb.co.com/yMFMxWC/People-using-online-payment-mobile-app.jpg',
    },
  ];

  return (
    <div className="relative bg-gradient-to-br from-blue-200 via-white to-indigo-200 py-12 rounded-lg  w-11/12 mx-auto mt-9  flex items-center justify-center">
      <div className="max-w-6xl mx-auto px-4 w-full">
      <Swiper
  modules={[Navigation, Autoplay]}
  navigation={{
    nextEl: '.swiper-button-next-custom',
    prevEl: '.swiper-button-prev-custom',
  }}
  autoplay={{ delay: 4000 }}
  loop
  className="relative rounded-2xl shadow-xl"
>
  {slides.map((slide) => (
    <SwiperSlide key={slide.id}>
      <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-8 py-16 px-6 md:px-12">
        <div>
          <h2 className="text-4xl md:text-6xl font-extrabold text-gray-800 mb-6">{slide.title}</h2>
          <p className="text-gray-700 text-lg md:text-xl mb-8">{slide.description}</p>

          <Link  to="/bills" className="relative inline-flex items-center px-12 py-3 overflow-hidden text-lg font-medium text-indigo-600 border-2 border-indigo-600 rounded-full hover:text-white group hover:bg-gray-50">
            <span className="absolute left-0 block w-full h-0 transition-all bg-indigo-600 opacity-100 group-hover:h-full top-1/2 group-hover:top-0 duration-400 ease"></span>
            <span className="absolute right-0 flex items-center justify-start w-10 h-10 duration-300 transform translate-x-full group-hover:translate-x-0 ease">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
            </span>
            <span className="relative">Pay Bill</span>
          </Link>
        </div>
        <div>
          <img src={slide.image} alt={slide.title} className="w-full h-auto rounded-xl shadow-lg" />
        </div>
      </div>
    </SwiperSlide>
  ))}

  {/* Bottom Centered Arrows */}
  <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-6">
    <div className="swiper-button-prev-custom bg-white/80 hover:bg-white text-blue-700 rounded-full p-3 shadow-md cursor-pointer">
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
      </svg>
    </div>
    <div className="swiper-button-next-custom bg-white/80 hover:bg-white text-blue-700 rounded-full p-3 shadow-md cursor-pointer">
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
      </svg>
    </div>
  </div>
</Swiper>

      </div>
    </div>
  );
};

export default HeroCard;

// import { Swiper, SwiperSlide } from 'swiper/react';
// import 'swiper/css';
// import 'swiper/css/navigation';
// import { Navigation, Autoplay } from 'swiper/modules';

// const HeroCard = () => {
//   const slides = [
//     {
//       id: 1,
//       title: 'Pay Electricity & Gas Bills Instantly',
//       description: 'Pay your DESCO, NESCO, TITAS bills anytime with a few clicks. Fast & reliable service.',
//       image: 'https://images.unsplash.com/photo-1581091226825-10c0d092dea0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60',
//     },
//     {
//       id: 2,
//       title: 'Water & Internet Bill Payments',
//       description: 'Manage your WASA and broadband bills effortlessly from one place.',
//       image: 'https://images.unsplash.com/photo-1581094278190-ffe8a70dfb2a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60',
//     },
//     {
//       id: 3,
//       title: 'Safe & Secure Transactions',
//       description: 'Your payments are encrypted and protected, ensuring full security and peace of mind.',
//       image: 'https://images.unsplash.com/photo-1605902711622-cfb43c4437f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60',
//     },
//   ];

//   return (
//     <div className="bg-gradient-to-br from-blue-100 via-white to-indigo-100 py-20 min-h-[40vh] flex items-center">
//       <div className="max-w-6xl mx-auto px-4 w-full relative">
//         <Swiper
//           modules={[Navigation, Autoplay]}
//           navigation={{
//             nextEl: '.swiper-button-next',
//             prevEl: '.swiper-button-prev',
//           }}
//           autoplay={{ delay: 3000 }}
//           loop
//           className="rounded-lg shadow-lg"
//         >
//           {slides.map((slide) => (
//             <SwiperSlide key={slide.id}>
//               <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-6 py-12 px-4 md:px-10">
//                 <div>
//                   <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mb-4">{slide.title}</h2>
//                   <p className="text-gray-600 text-lg mb-6">{slide.description}</p>
//                   <button className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition">Get Started</button>
//                 </div>
//                 <div>
//                   <img src={slide.image} alt={slide.title} className="w-full h-auto rounded-lg shadow" />
//                 </div>
//               </div>
//             </SwiperSlide>
//           ))}
//           <div className="swiper-button-prev !static mt-4 flex justify-center"></div>
//           <div className="swiper-button-next !static mt-4 flex justify-center"></div>
//         </Swiper>
//       </div>
//     </div>
//   );
// };

// export default HeroCard;