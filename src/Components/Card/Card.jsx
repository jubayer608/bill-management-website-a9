import React, { use } from "react";
import { motion } from "motion/react";

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const cardPromise = fetch("/card.json").then((res) => res.json());
const Card = () => {
  const cards = use(cardPromise);

  return (
    <div className="w-full max-w-6xl mx-auto px-4 mt-20">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold text-indigo-800">
          Why Choose AmarBill?
        </h2>
        <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
          Experience the easiest, safest, and most flexible way to pay all your
          bills in one place.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {cards.map((card, index) => (
          <motion.div
            key={index}
            className="bg-gradient-to-br from-indigo-50 to-white rounded-lg shadow-lg p-6 cursor-pointer hover:shadow-2xl hover:scale-[1.03] transition-all duration-300"
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <h3 className="text-xl font-semibold mb-4 text-indigo-800">
              {card.title}
            </h3>
            <p className="text-gray-700">{card.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Card;
