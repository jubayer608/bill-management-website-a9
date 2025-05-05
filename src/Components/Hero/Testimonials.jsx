import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import { motion } from 'framer-motion';
import 'swiper/css';

const testimonials = [
  {
    name: 'Rahim Uddin',
    feedback: 'AmarBill made my life so easy! I can pay all my utility bills from home with just a few clicks.',
  },
  {
    name: 'Salma Akter',
    feedback: 'Super fast and secure payments. The support team is also very responsive!',
  },
  {
    name: 'Tanvir Hasan',
    feedback: 'Finally, a single platform to handle all my payments without visiting multiple websites.',
  },
];

const Testimonials = () => {
  return (
    <section className="py-16 bg-gradient-to-r from-indigo-50 to-white">
      <div className="max-w-5xl mx-auto text-center mb-10">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-indigo-800"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          What Our Users Say
        </motion.h2>
        <motion.p
          className="text-gray-600 mt-3 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Trusted by thousands of users across Bangladesh for safe and instant bill payments.
        </motion.p>
      </div>

      <Swiper
        modules={[Autoplay]}
        spaceBetween={30}
        slidesPerView={1}
        loop
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        className="max-w-3xl mx-auto px-6"
      >
        {testimonials.map((item, index) => (
          <SwiperSlide key={index}>
            <motion.div
              className="bg-white shadow-xl rounded-lg p-8 text-center"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <p className="text-lg text-gray-700 mb-4">&ldquo;{item.feedback}&rdquo;</p>
              <h4 className="font-semibold text-indigo-700">{item.name}</h4>
            </motion.div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Testimonials;
