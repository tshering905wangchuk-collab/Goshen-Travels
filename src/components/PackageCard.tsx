import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, MapPin, ArrowRight } from 'lucide-react';
import { Package } from '../data';
import { motion } from 'motion/react';

interface PackageCardProps {
  pkg: Package;
}

const PackageCard: React.FC<PackageCardProps> = ({ pkg }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-slate-100 group"
    >
      <div className="relative h-64 overflow-hidden">
        <img
          src={pkg.image}
          alt={pkg.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-white/90 backdrop-blur-sm text-primary text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            {pkg.destination}
          </span>
        </div>
        {pkg.featured && (
          <div className="absolute top-4 right-4">
            <span className="bg-primary text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
              Best Seller
            </span>
          </div>
        )}
      </div>
      
      <div className="p-6">
        <div className="flex items-center gap-2 text-slate-500 text-xs mb-3">
          <Clock size={14} />
          <span>{pkg.duration}</span>
        </div>
        <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{pkg.title}</h3>
        <p className="text-slate-600 text-sm line-clamp-2 mb-6">
          {pkg.description}
        </p>
        
        <div className="flex items-center justify-between pt-4 border-t border-slate-50">
          <div>
            <span className="text-slate-400 text-xs block">Starting from</span>
            <span className="text-primary font-bold text-lg">{pkg.price}</span>
          </div>
          <Link
            to="/contact"
            className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-primary transition-colors"
          >
            Inquire <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default PackageCard;
