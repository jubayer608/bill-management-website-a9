import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router';

const BillCard = ({ bills }) => {
    const{id}=bills
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
      className="max-w-4xl mx-auto my-4 px-4"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between bg-gradient-to-r from-indigo-700 via-purple-700 to-pink-700 text-white p-4 rounded-2xl shadow-lg gap-4">
        <div className="flex items-center gap-4 w-full md:w-auto">
          <img
            src={bills.organization_image}
            alt={bills.organization}
            className="w-20 h-20 object-contain rounded-lg bg-white p-2"
          />
          <div className="flex items-center justify-center bg-slate-700 rounded-xl p-3 w-12 h-12">
            <img
              src={bills.icon}
              alt="icon"
              className="w-6 h-6"
            />
          </div>
        </div>

        <div className="flex-1 text-center md:text-left">
          <h2 className="text-xl font-bold mb-1">{bills.organization.toUpperCase()}</h2>
          <p className="italic text-gray-300">{bills.bill_type}</p>
          <p className="mt-2 text-sm">
            Amount: <span className="font-semibold">{bills.amount}</span>
          </p>
          <p className="text-sm">
            Due Date: <span className="font-semibold">{new Date(bills.due_date).toLocaleDateString('en-GB', {
              day: '2-digit',
              month: 'long',
              year: 'numeric'
            })}</span>
          </p>
        </div>

        <div className="flex justify-center md:justify-end w-full md:w-auto">
  {bills.paid ? (
    <span className="bg-green-600 text-white font-semibold py-2 px-4 rounded-lg shadow w-full md:w-auto flex items-center justify-center gap-2">
      ✅ Paid
    </span>
  ) : (
    <Link
      to={`/bills-details/${id}`}
      className="bg-green-500 hover:bg-green-600 text-center transition-colors text-white font-semibold py-2 px-4 rounded-lg shadow w-full md:w-auto"
    >
      Pay
    </Link>
  )}
</div>
      </div>
    </motion.div>
  );
};
export default BillCard
