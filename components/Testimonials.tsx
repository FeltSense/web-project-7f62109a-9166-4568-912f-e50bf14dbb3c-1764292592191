'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const testimonials = [
  {
    name: 'Marcus Chen',
    role: 'Lost 45 lbs in 6 months',
    quote: 'FitForce completely transformed my life. The trainers pushed me beyond what I thought possible. I went from barely running a mile to completing my first marathon.',
    avatar: 'https://i.pravatar.cc/150?img=12',
    thumbnail: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop',
  },
  {
    name: 'Jessica Williams',
    role: 'Gained 15 lbs muscle',
    quote: 'As a busy mom of three, I never thought I could get in shape. FitForce made it happen with flexible classes and incredible support. Best decision I ever made.',
    avatar: 'https://i.pravatar.cc/150?img=5',
    thumbnail: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&h=400&fit=crop',
  },
  {
    name: 'David Rodriguez',
    role: 'Pro Athlete',
    quote: 'I train at gyms worldwide, and FitForce is elite-level. The equipment, the atmosphere, the community—everything is designed for serious results.',
    avatar: 'https://i.pravatar.cc/150?img=68',
    thumbnail: 'https://images.unsplash.com/photo-1581009146145-b5ef050c149a?w=600&h=400&fit=crop',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 md:py-32 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block text-orange-600 font-semibold text-sm uppercase tracking-wider mb-4">Success Stories</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.2] text-slate-900 mb-6">Real Results. Real People.</h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">Watch our members share their incredible transformation journeys at FitForce Gym.</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-md hover:-translate-y-1 transition-all duration-300 group"
            >
              {/* Video Thumbnail with Play Button */}
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={testimonial.thumbnail}
                  alt={`${testimonial.name}'s transformation`}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-slate-900/40 group-hover:bg-slate-900/30 transition-colors duration-300" />
                
                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:bg-orange-700 transition-all duration-300">
                    <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>

                {/* Duration Badge */}
                <div className="absolute bottom-3 right-3 bg-slate-900/80 text-white text-xs font-medium px-2 py-1 rounded">
                  2:45
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="text-slate-600 text-sm leading-relaxed mb-5 line-clamp-3">&quot;{testimonial.quote}&quot;</p>
                
                <div className="flex items-center gap-4">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden ring-2 ring-orange-100">
                    <Image
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900">{testimonial.name}</h4>
                    <p className="text-sm text-lime-600 font-medium">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-orange-600 font-semibold hover:text-orange-700 transition-colors duration-300"
          >
            Start Your Transformation
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}