'use client';

import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle, MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');
    
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      message: formData.get('message'),
    };

    try {
      const response = await fetch('https://deep-api-server-2moiw.kinsta.app/api/form_submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          form_id: 'contact_form',
          form_data: data,
          project_id: '7f62109a-9166-4568-912f-e50bf14dbb3c',
          founder_id: '',
        }),
      });

      if (response.ok) {
        setStatus('success');
        e.currentTarget.reset();
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    }
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Visit Us',
      detail: '123 Fitness Boulevard, Downtown',
    },
    {
      icon: Phone,
      title: 'Call Us',
      detail: '(555) 123-4567',
    },
    {
      icon: Mail,
      title: 'Email Us',
      detail: 'hello@fitforcegym.com',
    },
    {
      icon: Clock,
      title: 'Hours',
      detail: 'Mon-Sun: 5AM - 11PM',
    },
  ];

  return (
    <section id="contact" className="py-24 md:py-32 bg-slate-900">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-lime-400 font-semibold tracking-wide uppercase text-sm mb-4">Get In Touch</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.2] text-white mb-6">Ready to Transform Your Body?</h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">Start your fitness journey today. Drop us a message and our team will get back to you within 24 hours.</p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Contact Info Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2 space-y-8"
          >
            <div>
              <h3 className="text-xl md:text-2xl font-semibold tracking-tight leading-[1.3] text-white mb-4">FitForce Gym</h3>
              <p className="text-slate-400 leading-relaxed">Where strength meets determination. Join our community of athletes pushing their limits every single day.</p>
            </div>

            <div className="space-y-6">
              {contactInfo.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center border border-slate-700">
                    <item.icon className="w-5 h-5 text-orange-600" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">{item.title}</h4>
                    <p className="text-slate-400">{item.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="pt-6 border-t border-slate-800">
              <p className="text-slate-500 text-sm">Follow us on social media for daily workout tips and motivation.</p>
              <div className="flex gap-4 mt-4">
                <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center border border-slate-700 hover:border-orange-600 transition-colors cursor-pointer">
                  <span className="text-slate-400 text-sm font-bold">IG</span>
                </div>
                <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center border border-slate-700 hover:border-orange-600 transition-colors cursor-pointer">
                  <span className="text-slate-400 text-sm font-bold">FB</span>
                </div>
                <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center border border-slate-700 hover:border-orange-600 transition-colors cursor-pointer">
                  <span className="text-slate-400 text-sm font-bold">YT</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-3"
          >
            {status === 'success' ? (
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-12 text-center">
                <div className="w-16 h-16 bg-lime-400 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-8 h-8 text-slate-900" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">Message Sent!</h3>
                <p className="text-slate-500">Thanks for reaching out. Our team will contact you within 24 hours to discuss your fitness goals.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 md:p-10 space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="block text-sm font-semibold text-slate-900">Full Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      name="name" 
                      required 
                      placeholder="John Smith"
                      className="w-full rounded-xl border border-slate-200 focus:ring-2 py-4 px-5 focus:border-orange-600 focus:ring-orange-600 focus:ring-opacity-20 outline-none transition-all duration-300 text-slate-900 placeholder:text-slate-400" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="block text-sm font-semibold text-slate-900">Email Address</label>
                    <input 
                      type="email" 
                      id="email" 
                      name="email" 
                      required 
                      placeholder="john@example.com"
                      className="w-full rounded-xl border border-slate-200 focus:ring-2 py-4 px-5 focus:border-orange-600 focus:ring-orange-600 focus:ring-opacity-20 outline-none transition-all duration-300 text-slate-900 placeholder:text-slate-400" 
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="block text-sm font-semibold text-slate-900">Phone Number</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    name="phone" 
                    placeholder="(555) 123-4567"
                    className="w-full rounded-xl border border-slate-200 focus:ring-2 py-4 px-5 focus:border-orange-600 focus:ring-orange-600 focus:ring-opacity-20 outline-none transition-all duration-300 text-slate-900 placeholder:text-slate-400" 
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="block text-sm font-semibold text-slate-900">Your Message</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    rows={4} 
                    required 
                    placeholder="Tell us about your fitness goals..."
                    className="w-full rounded-xl border border-slate-200 focus:ring-2 py-4 px-5 focus:border-orange-600 focus:ring-orange-600 focus:ring-opacity-20 outline-none transition-all duration-300 text-slate-900 placeholder:text-slate-400 resize-none"
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  disabled={status === 'loading'} 
                  className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-xl px-8 py-4 transition-all duration-300 shadow-sm hover:shadow-md disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {status === 'loading' ? (
                    <>
                      <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      Start Your Journey
                      <Send className="w-5 h-5" />
                    </>
                  )}
                </button>
                {status === 'error' && (
                  <p className="text-red-500 text-sm text-center">Something went wrong. Please try again.</p>
                )}
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}