import React from 'react';
import { motion } from 'framer-motion';

const BillDetailsCard = ({ bills }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.5 }}
      className="max-w-3xl mx-auto my-8 px-4"
    >
      <div className="flex flex-col md:flex-row items-center justify-between bg-gradient-to-br from-blue-800 via-indigo-800 to-purple-800  text-white p-6 rounded-2xl shadow-xl gap-6 border border-slate-700">
        <div className="flex items-center gap-5 w-full md:w-auto">
          <img
            src={bills.organization_image}
            alt={bills.organization}
            className="w-32 h-32 object-contain rounded-xl bg-white p-4 shadow-lg"
          />
          <div className="flex items-center justify-center bg-gray-800 rounded-lg p-4 w-16 h-16 shadow-inner">
            <img
              src={bills.icon}
              alt="icon"
              className="w-8 h-8"
            />
          </div>
        </div>

        <div className="flex-1 text-center md:text-left space-y-3">
          <h2 className="text-3xl font-bold tracking-wider">{bills.organization}</h2>
          <p className="italic text-gray-400 text-lg capitalize">{bills.bill_type}</p>
          <p className="text-base">
            Amount: <span className="font-semibold">{bills.amount}</span>
          </p>
          <p className="text-base">
            Due Date: <span className="font-semibold">{new Date(bills.due_date).toLocaleDateString('en-GB', {
              day: '2-digit',
              month: 'long',
              year: 'numeric'
            })}</span>
          </p>
        </div>

        <div className="flex justify-center md:justify-end w-full md:w-auto">
          <button className="bg-green-500 hover:bg-green-600 active:scale-95 transition-transform text-white font-semibold py-2 px-6 rounded-lg shadow-md w-full md:w-auto">
            Pay Bill
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default BillDetailsCard;
