'use client';

import { motion } from 'framer-motion';
import { Check, Zap, Crown, Dumbbell } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    price: '$29',
    period: '/month',
    description: 'Perfect for beginners ready to start their fitness journey',
    features: [
      'Full gym access during off-peak hours',
      'Basic fitness assessment',
      'Access to cardio equipment',
      'Locker room access',
      'Mobile app tracking',
    ],
    popular: false,
    icon: Dumbbell,
  },
  {
    name: 'Pro',
    price: '$59',
    period: '/month',
    description: 'Our most popular plan for serious fitness enthusiasts',
    features: [
      '24/7 unlimited gym access',
      '2 personal training sessions/month',
      'All group fitness classes',
      'Nutrition consultation',
      'Body composition analysis',
      'Priority equipment booking',
    ],
    popular: true,
    icon: Crown,
  },
  {
    name: 'Elite',
    price: '$99',
    period: '/month',
    description: 'The ultimate package for maximum results',
    features: [
      'Everything in Pro plan',
      'Unlimited personal training',
      'Custom meal plans',
      'Recovery zone access',
      'Guest passes (2/month)',
    ],
    popular: false,
    icon: Zap,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-orange-600 font-semibold text-sm uppercase tracking-wider mb-4">Pricing Plans</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.2] text-slate-900 mb-6">
            Choose Your Path to <span className="text-orange-600">Greatness</span>
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            No hidden fees. No contracts. Just results. Start your transformation today with a plan that fits your goals.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 items-center">
          {plans.map((plan, index) => {
            const Icon = plan.icon;
            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative bg-white rounded-2xl border transition-all duration-300 ${
                  plan.popular 
                    ? 'border-orange-600 shadow-xl shadow-orange-600/10 scale-105 z-10 p-10' 
                    : 'border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-1 p-8'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-lime-400 text-slate-900 text-sm font-bold px-4 py-1.5 rounded-full">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="text-center mb-8">
                  <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl mb-4 ${
                    plan.popular ? 'bg-orange-600 text-white' : 'bg-orange-50 text-orange-600'
                  }`}>
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl md:text-2xl font-semibold tracking-tight leading-[1.3] text-slate-900 mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-slate-500 text-sm">{plan.description}</p>
                </div>

                <div className="text-center mb-8">
                  <span className="text-5xl font-bold text-slate-900">{plan.price}</span>
                  <span className="text-slate-500">{plan.period}</span>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <div className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5 ${
                        plan.popular ? 'bg-orange-600' : 'bg-orange-100'
                      }`}>
                        <Check className={`w-3 h-3 ${plan.popular ? 'text-white' : 'text-orange-600'}`} />
                      </div>
                      <span className="text-slate-600">{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={`block w-full text-center font-semibold rounded-xl px-8 py-4 transition-all duration-300 ${
                    plan.popular
                      ? 'bg-orange-600 hover:bg-orange-700 text-white shadow-sm hover:shadow-md'
                      : 'border-2 border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-white'
                  }`}
                >
                  Get Started
                </a>
              </motion.div>
            );
          })}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center text-slate-500 mt-12"
        >
          All plans include a <span className="text-orange-600 font-semibold">7-day free trial</span>. Cancel anytime.
        </motion.p>
      </div>
    </section>
  );
}
