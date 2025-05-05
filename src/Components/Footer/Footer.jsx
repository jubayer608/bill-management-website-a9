import React from 'react';
import { Link } from 'react-router';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-blue-100 via-white to-indigo-100 text-gray-700 py-10 mt-16 border-t">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Logo & About */}
        <div>
          <Link to="/" className="flex items-center text-2xl font-bold text-gray-800 mb-3">
            <img src="https://i.ibb.co/B2rX7pZ1/bill.png" alt="AmarBill Logo" className="w-10 mr-2" />
            Amar<span className="text-pink-600">Bill</span>
          </Link>
          <p className="text-sm text-gray-600">
            AmarBill is your trusted platform for paying utility bills safely, securely, and conveniently across Bangladesh. Stay connected and stress-free.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-blue-600">Home</Link></li>
            <li><Link to="/bills" className="hover:text-blue-600">Bills</Link></li>
            <li><Link to="/profile" className="hover:text-blue-600">Profile</Link></li>
            <li><Link to="/contact" className="hover:text-blue-600">Contact Us</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-lg font-semibold mb-3">Contact</h4>
          <p className="text-sm mb-2">Email: support@amarbill.com</p>
          <p className="text-sm mb-2">Phone: +880 1234 567 890</p>
          <div className="flex space-x-4 mt-3">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-500">
              <i className="fab fa-facebook-f"></i> Facebook
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400">
              <i className="fab fa-twitter"></i> Twitter
            </a>
          </div>
        </div>
      </div>

      <div className="mt-8 text-center text-xs text-gray-500">
        &copy; {new Date().getFullYear()} AmarBill. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
