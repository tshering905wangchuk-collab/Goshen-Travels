import React from 'react';
import { PACKAGES } from '../data';
import PackageCard from '../components/PackageCard';
import { motion } from 'motion/react';
import { Search } from 'lucide-react';

const Packages = () => {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="text-center mb-16">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl mb-6"
          >
            Explore Our Travel Packages
          </motion.h1>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            From the serene mountains of Bhutan to the vibrant landscapes of India, find the perfect trip that fits your budget and style.
          </p>
        </header>

        {/* Filters Placeholder */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {['All Destinations', 'Bhutan', 'India', 'Honeymoon', 'Adventure'].map((filter, idx) => (
            <button
              key={idx}
              className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
                idx === 0 ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PACKAGES.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>

        {/* Custom Request CTA */}
        <div className="mt-20 bg-slate-50 rounded-3xl p-12 text-center border border-slate-100">
          <h2 className="text-2xl md:text-3xl mb-4">Didn't find what you're looking for?</h2>
          <p className="text-slate-600 mb-8 max-w-xl mx-auto">
            We specialize in custom itineraries. Tell us your dream destination and budget, and we'll build the perfect trip for you.
          </p>
          <a
            href="https://wa.me/97517000000"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-2xl font-bold shadow-xl shadow-primary/20 hover:scale-105 transition-transform"
          >
            Request Custom Itinerary
          </a>
        </div>
      </div>
    </div>
  );
};

export default Packages;
