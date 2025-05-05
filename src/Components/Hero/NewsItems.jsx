import React from 'react';
import { motion } from 'framer-motion';

const newsItems = [
  {
    title: 'Scheduled Maintenance',
    date: 'May 6, 2025',
    description: 'Our system will undergo maintenance from 1 AM to 3 AM. Services may be temporarily unavailable.',
  },
  {
    title: 'New Partnership with bKash',
    date: 'April 28, 2025',
    description: 'We’re excited to announce that bKash payments are now fully supported on AmarBill!',
  },
  {
    title: 'Discount on Utility Payments',
    date: 'April 15, 2025',
    description: 'Enjoy 5% cashback on all WASA bill payments through AmarBill until May 15.',
  },
];

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const NewsItems = () => {
  return (
    <section className="py-12 bg-white">
      <motion.div
        className="text-center mb-10"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        variants={fadeIn}
      >
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Latest News & Announcements</h2>
        <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
          Stay updated with the latest news, offers, and system announcements from AmarBill.
        </p>
      </motion.div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4">
        {newsItems.map((news, idx) => (
          <motion.div
            key={idx}
            className="bg-gray-50 p-6 rounded-lg shadow hover:shadow-lg transition"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
          >
            <h3 className="text-xl font-semibold text-blue-700">{news.title}</h3>
            <p className="text-sm text-gray-500 mt-1">{news.date}</p>
            <p className="text-gray-700 mt-4">{news.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default NewsItems;
