// components/Organizations.jsx
import React from 'react';

const organizations = [
  { name: 'DESCO', logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAgJooRq9VAde9Nc87lEssOjcTQ2g61R5eig&s' },
  { name: 'NESCO', logo: '/logos/nesco.png' },
  { name: 'WASA', logo: '/logos/wasa.png' },
  { name: 'TITAS', logo: '/logos/titas.png' },
  { name: 'BTCL', logo: '/logos/btcl.png' },
  { name: 'Grameenphone', logo: '/logos/gp.png' },
];

const HeroSec = () => {
  return (
    <section className="py-10 bg-gray-50">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">We Support Payments For</h2>
        <p className="text-gray-600 mt-2">Pay your bills from various government and private organizations</p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 max-w-6xl mx-auto px-4">
        {organizations.map((org, idx) => (
          <div
            key={idx}
            className="bg-white shadow-md rounded-lg p-4 flex flex-col items-center justify-center hover:scale-105 transition"
          >
            <img src={org.logo} alt={org.name} className="h-16 w-auto object-contain" />
            <p className="mt-2 text-sm font-medium text-gray-700">{org.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HeroSec;
