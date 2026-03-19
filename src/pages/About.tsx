import React from 'react';
import { motion } from 'motion/react';
import { Heart, ShieldCheck, Globe, Users } from 'lucide-react';

const About = () => {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">Our Story</span>
            <h1 className="text-4xl md:text-5xl mb-8 leading-tight">
              Making Travel <span className="text-primary">Simple, Human,</span> and Affordable.
            </h1>
            <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
              <p>
                Goshen Travels started with a simple observation: travel planning was becoming too corporate, too expensive, and too stressful.
              </p>
              <p>
                We wanted to bring back the human touch. We believe that everyone deserves to experience the magic of the Himalayas and the richness of Indian culture without worrying about logistics or hidden costs.
              </p>
              <p>
                Based in the heart of Bhutan and Siliguri, we are a team of local experts who know these lands better than anyone. We don't just sell tours; we share our home with you.
              </p>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=2071&auto=format&fit=crop"
                alt="Travel Team"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-3xl shadow-xl max-w-xs hidden md:block border border-slate-100">
              <p className="text-primary font-bold text-4xl mb-2">8+</p>
              <p className="text-slate-600 font-medium">Years of creating unforgettable memories for travelers worldwide.</p>
            </div>
          </motion.div>
        </div>

        {/* Mission & Values */}
        <div className="bg-slate-50 rounded-[3rem] p-12 md:p-20 mb-24">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl mb-6">Our Mission</h2>
            <p className="text-slate-600 text-lg">
              To empower budget-conscious travelers with high-quality, personalized travel experiences that inspire wonder and build cross-cultural connections.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Heart className="text-primary" />,
                title: 'Human First',
                desc: 'We treat every traveler like family, not a booking number.'
              },
              {
                icon: <ShieldCheck className="text-primary" />,
                title: 'Trustworthy',
                desc: 'Transparent pricing with zero hidden fees. What you see is what you pay.'
              },
              {
                icon: <Globe className="text-primary" />,
                title: 'Local Expertise',
                desc: 'Our guides are locals who share hidden gems you won\'t find in guidebooks.'
              },
              {
                icon: <Users className="text-primary" />,
                title: 'Community',
                desc: 'We support local businesses and promote sustainable tourism in our regions.'
              }
            ].map((value, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                <div className="bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                  {value.icon}
                </div>
                <h3 className="text-lg font-bold mb-3">{value.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Trust Elements */}
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-12">Recognized & Trusted By</h2>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all">
            <div className="text-2xl font-black italic">BHUTAN TOURISM</div>
            <div className="text-2xl font-black italic">INDIA TRAVELS</div>
            <div className="text-2xl font-black italic">ADVENTURE CO</div>
            <div className="text-2xl font-black italic">GLOBAL NOMAD</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
