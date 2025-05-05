import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/grid';
import { Grid, Autoplay } from 'swiper/modules';

const Hero = () => {
  const organizations = [
    { name: 'DESCO', img: 'https://upload.wikimedia.org/wikipedia/en/6/68/DESCO_Logo.png' },
    { name: 'NESCO', img: 'https://upload.wikimedia.org/wikipedia/en/e/e0/NESCO_logo.png' },
    { name: 'WASA', img: 'https://upload.wikimedia.org/wikipedia/en/7/70/WASA_logo.png' },
    { name: 'TITAS', img: 'https://upload.wikimedia.org/wikipedia/en/5/55/TITAS_Gas_Logo.png' },
    { name: 'BTCL', img: 'https://upload.wikimedia.org/wikipedia/en/2/2e/BTCL_logo.png' },
    { name: 'PGCB', img: 'https://upload.wikimedia.org/wikipedia/en/f/f1/PGCB_logo.png' },
  ];

  return (
    <div className="bg-gradient-to-br from-blue-200 via-white to-indigo-200 py-24 min-h-screen flex flex-col items-center justify-center gap-16">
      {/* Main Hero Section */}
      <div className="text-center max-w-2xl">
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-800 mb-6">Easy Utility Bill Payment</h1>
        <p className="text-gray-700 text-lg md:text-xl mb-8">Pay electricity, gas, water, internet, and more directly from your balance with just a few clicks.</p>
        <button className="bg-blue-700 text-white px-8 py-3 rounded-full hover:bg-blue-800 transition">Get Started</button>
      </div>

      {/* Organization Logos Section */}
      <div className="max-w-5xl w-full px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">We Work With</h2>
        <Swiper
          modules={[Grid, Autoplay]}
          grid={{ rows: 2, fill: 'row' }}
          spaceBetween={30}
          slidesPerView={3}
          autoplay={{ delay: 2500 }}
          loop
          className="w-full"
        >
          {organizations.map((org, idx) => (
            <SwiperSlide key={idx} className="flex flex-col items-center justify-center p-4">
              <img src={org.img} alt={org.name} className="w-24 h-24 object-contain mb-2" />
              <p className="text-center text-gray-700 font-medium">{org.name}</p>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Additional Sections Placeholder */}
      <div className="w-full max-w-6xl px-4 grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-xl font-semibold mb-4">Account Security</h3>
          <p className="text-gray-600">We ensure your transactions are secure with top-level encryption and real-time monitoring.</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-xl font-semibold mb-4">24/7 Support</h3>
          <p className="text-gray-600">Our customer support team is available around the clock to assist you with any queries.</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-xl font-semibold mb-4">Easy Statements</h3>
          <p className="text-gray-600">Download and view your payment history and billing statements anytime you need.</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-xl font-semibold mb-4">Multi-Payment Options</h3>
          <p className="text-gray-600">Choose from multiple payment methods including bKash, Nagad, Rocket, and bank cards.</p>
        </div>
      </div>
    </div>
  );
};

export default Hero;
