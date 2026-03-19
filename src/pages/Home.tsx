import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { MessageCircle, CheckCircle, Users, Wallet, Zap, ArrowRight, Star } from 'lucide-react';
import { PACKAGES, TESTIMONIALS } from '../data';
import PackageCard from '../components/PackageCard';

const Home = () => {
  const featuredPackages = PACKAGES.filter(p => p.featured);

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1506461883276-594a12b11cf3?q=80&w=2070&auto=format&fit=crop"
            alt="Bhutan Landscape"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-slate-900/40 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl text-white"
          >
            <span className="inline-block bg-primary/20 backdrop-blur-sm text-primary-light border border-primary/30 px-4 py-1 rounded-full text-sm font-bold mb-6">
              Affordable & Stress-Free Travel
            </span>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-[1.1]">
              Your Dream Trip, <br />
              <span className="text-primary">Made Simple.</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-10 max-w-lg leading-relaxed">
              Customized travel packages for Bhutan and India that don't break the bank. We handle the planning, you make the memories.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://wa.me/97517000000"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-xl shadow-green-500/20 transition-all"
              >
                <MessageCircle fill="currentColor" /> Chat on WhatsApp
              </a>
              <Link
                to="/packages"
                className="flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-900 px-8 py-4 rounded-2xl font-bold text-lg shadow-xl transition-all"
              >
                View Packages <ArrowRight />
              </Link>
            </div>

            <div className="mt-12 flex items-center gap-6">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <img
                    key={i}
                    src={`https://i.pravatar.cc/100?img=${i + 10}`}
                    alt="User"
                    className="w-10 h-10 rounded-full border-2 border-slate-900"
                  />
                ))}
              </div>
              <p className="text-sm text-slate-300">
                <span className="text-white font-bold">100+</span> Happy Travelers this month
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Indicators / Stats */}
      <section className="py-12 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Happy Travelers', value: '1,200+' },
              { label: 'Destinations', value: '15+' },
              { label: 'Years Experience', value: '8+' },
              { label: 'Customer Rating', value: '4.9/5' },
            ].map((stat, idx) => (
              <div key={idx} className="text-center">
                <p className="text-3xl font-bold text-slate-900 mb-1">{stat.value}</p>
                <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Packages */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-xl">
              <h2 className="text-3xl md:text-4xl mb-4">Popular Travel Packages</h2>
              <p className="text-slate-600">
                Handpicked experiences designed for comfort and affordability. Limited slots available for the upcoming season!
              </p>
            </div>
            <Link to="/packages" className="text-primary font-bold flex items-center gap-2 hover:underline">
              View All Packages <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredPackages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <img src="https://picsum.photos/seed/pattern/800/800" alt="Pattern" className="w-full h-full object-cover" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl mb-6">Why Choose Goshen Travels?</h2>
            <p className="text-slate-400">
              We believe travel should be accessible to everyone. We take care of the logistics so you can focus on the journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                icon: <Users className="text-primary w-10 h-10" />,
                title: 'Personalized Service',
                desc: 'No cookie-cutter tours. We customize every itinerary to match your pace and interests.'
              },
              {
                icon: <Wallet className="text-primary w-10 h-10" />,
                title: 'Budget-Friendly Options',
                desc: 'Premium experiences at affordable prices. We negotiate the best rates for our travelers.'
              },
              {
                icon: <Zap className="text-primary w-10 h-10" />,
                title: 'Fast Response Time',
                desc: 'Get your custom itinerary and quotes in minutes, not days. We value your time.'
              }
            ].map((benefit, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/5 backdrop-blur-sm p-8 rounded-3xl border border-white/10"
              >
                <div className="mb-6">{benefit.icon}</div>
                <h3 className="text-xl font-bold mb-4">{benefit.title}</h3>
                <p className="text-slate-400 leading-relaxed">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Preview */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl mb-4">What Our Travelers Say</h2>
            <div className="flex justify-center gap-1 text-yellow-500 mb-4">
              {[1, 2, 3, 4, 5].map(i => <Star key={i} fill="currentColor" size={20} />)}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.slice(0, 3).map((t) => (
              <div key={t.id} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 italic text-slate-600 relative">
                <div className="absolute -top-4 left-8 bg-primary text-white p-2 rounded-lg">
                  <Star size={16} fill="currentColor" />
                </div>
                <p className="mb-6">"{t.text}"</p>
                <div className="flex items-center gap-4 not-italic">
                  <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center font-bold text-slate-500">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 text-sm">{t.name}</p>
                    <p className="text-xs text-slate-400">{t.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/testimonials" className="text-primary font-bold hover:underline">
              Read More Reviews
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-primary rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden shadow-2xl shadow-primary/30">
            <div className="absolute inset-0 opacity-10 pointer-events-none">
              <img src="https://picsum.photos/seed/cta/1200/800" alt="Background" className="w-full h-full object-cover" />
            </div>
            
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready for your next adventure?</h2>
              <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
                Stop dreaming and start planning. Get your custom itinerary in minutes.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <a
                  href="https://wa.me/97517000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-primary px-10 py-5 rounded-2xl font-bold text-xl shadow-xl hover:scale-105 transition-transform"
                >
                  Chat on WhatsApp
                </a>
                <Link
                  to="/contact"
                  className="bg-primary-dark text-white border border-white/20 px-10 py-5 rounded-2xl font-bold text-xl hover:bg-slate-900 transition-colors"
                >
                  Contact Form
                </Link>
              </div>
              <p className="mt-8 text-sm text-white/60">
                <CheckCircle size={16} className="inline mr-2" /> No hidden fees • <CheckCircle size={16} className="inline mr-2" /> Fast response
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
