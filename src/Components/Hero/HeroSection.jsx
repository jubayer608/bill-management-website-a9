import React, { use } from 'react';
import { motion } from 'framer-motion';

// const organizations = [
//   { name: 'DESCO', logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAgJooRq9VAde9Nc87lEssOjcTQ2g61R5eig&s' },
//   { name: 'NESCO', logo: '/logos/nesco.png' },
//   { name: 'WASA', logo: '/logos/wasa.png' },
//   { name: 'TITAS', logo: '/logos/titas.png' },
//   { name: 'BTCL', logo: '/logos/btcl.png' },
//   { name: 'Grameenphone', logo: '/logos/gp.png' },
// ];

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};
const orgPromise =fetch("/org.json").then(res=>res.json())

const HeroSection = () => {
  const organizations = use(orgPromise)
  return (
    <section className="py-10  bg-gray-50">
      <motion.div
        className="text-center mb-6"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        variants={fadeIn}
      >
        <motion.h2 className="text-2xl font-bold text-gray-800">
          We Support Payments For
        </motion.h2>
        <motion.p className="text-gray-600 mt-2">
          Pay your bills from various government and private organizations
        </motion.p>
      </motion.div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 max-w-6xl mx-auto px-4">
        {organizations.map((org, idx) => (
          <motion.div
            key={idx}
            className="bg-white shadow-md rounded-lg p-4 flex flex-col items-center justify-center hover:scale-105 transition"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
          >
            <img src={org.logo} alt={org.name} className="h-16 w-auto object-contain" />
            <p className="mt-2 text-sm font-medium text-gray-700">{org.name}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default HeroSection;
