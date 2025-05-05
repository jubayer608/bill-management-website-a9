import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';

const data = [
  { name: 'Bills Processed', count: 120000 },
  { name: 'Active Users', count: 35000 },
  { name: 'Partner Organizations', count: 15 },
];

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const StatsSection = () => {
  return (
    <section className="py-12 bg-gray-50">
      <motion.div
        className="text-center mb-10"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        variants={fadeIn}
      >
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Our Impact in Numbers</h2>
        <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
          We’re proud to serve thousands of users every day and help streamline bill payments across Bangladesh.
        </p>
      </motion.div>

      <div className="max-w-4xl mx-auto px-4">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
            <XAxis dataKey="name" stroke="#4B5563" />
            <YAxis stroke="#4B5563" />
            <Tooltip />
            <Bar dataKey="count" fill="#6366F1" radius={[10, 10, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
};

export default StatsSection;
