import React from 'react';
import { TESTIMONIALS } from '../data';
import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="text-center mb-20">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl mb-6"
          >
            Stories from Our Travelers
          </motion.h1>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            We've helped over 1,200 travelers discover the magic of Bhutan and India. Here are some of their experiences.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100 relative group hover:shadow-xl transition-all"
            >
              <Quote className="absolute top-8 right-8 text-slate-100 group-hover:text-primary/10 transition-colors" size={60} />
              
              <div className="flex gap-1 text-yellow-500 mb-6">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} fill="currentColor" size={18} />
                ))}
              </div>

              <p className="text-slate-700 text-lg leading-relaxed mb-8 relative z-10">
                "{t.text}"
              </p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center font-bold text-primary text-xl">
                  {t.name[0]}
                </div>
                <div>
                  <p className="font-bold text-slate-900">{t.name}</p>
                  <p className="text-sm text-slate-400">{t.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Video Testimonial Placeholder */}
        <div className="mt-24 bg-slate-900 rounded-[3rem] p-12 md:p-20 text-center text-white">
          <h2 className="text-3xl mb-8">See the Journey</h2>
          <div className="aspect-video max-w-4xl mx-auto bg-white/10 rounded-3xl flex items-center justify-center border border-white/10 group cursor-pointer overflow-hidden relative">
            <img 
              src="https://images.unsplash.com/photo-1523233127167-35c182211f61?q=80&w=2070&auto=format&fit=crop" 
              alt="Video Thumbnail" 
              className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform"
              referrerPolicy="no-referrer"
            />
            <div className="relative z-10 bg-white text-slate-900 w-20 h-20 rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
              <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[15px] border-l-slate-900 border-b-[10px] border-b-transparent ml-1"></div>
            </div>
            <p className="absolute bottom-8 left-1/2 -translate-x-1/2 font-bold text-white/80">Watch our travelers' Bhutan experience</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
