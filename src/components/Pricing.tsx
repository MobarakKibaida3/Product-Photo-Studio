import React from 'react';
import { motion } from 'motion/react';
import { Check, Zap } from 'lucide-react';

const plans = [
  {
    name: "FREE",
    price: "0",
    description: "Perfect for trying out the magic.",
    features: [
      "5 generations per day",
      "1024px resolution",
      "Basic scenes",
      "Watermark on exports"
    ],
    buttonText: "Start for Free",
    popular: false
  },
  {
    name: "PRO",
    price: "19",
    description: "Best for growing brands & creators.",
    features: [
      "200 generations per month",
      "4K resolution",
      "Avatar + Product mode",
      "All premium scenes",
      "No watermark"
    ],
    buttonText: "Upgrade to Pro",
    popular: true
  },
  {
    name: "BUSINESS",
    price: "49",
    description: "For high-volume content teams.",
    features: [
      "Unlimited generations",
      "8K resolution",
      "Batch generation",
      "Team workspace",
      "Priority rendering"
    ],
    buttonText: "Contact Sales",
    popular: false
  }
];

export default function Pricing() {
  const [isYearly, setIsYearly] = React.useState(false);

  return (
    <section id="pricing" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold mb-6">Simple Pricing</h2>
          
          {/* Toggle */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <span className={`text-sm font-medium ${!isYearly ? 'text-zinc-900 dark:text-white' : 'text-zinc-500'}`}>Monthly</span>
            <button 
              onClick={() => setIsYearly(!isYearly)}
              className="w-14 h-7 bg-zinc-200 dark:bg-zinc-800 rounded-full relative p-1 transition-colors"
            >
              <div className={`w-5 h-5 bg-brand rounded-full transition-transform ${isYearly ? 'translate-x-7' : 'translate-x-0'}`} />
            </button>
            <span className={`text-sm font-medium ${isYearly ? 'text-zinc-900 dark:text-white' : 'text-zinc-500'}`}>
              Yearly <span className="text-brand text-xs font-bold ml-1">Save 20%</span>
            </span>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative p-8 rounded-3xl border ${plan.popular ? 'border-brand shadow-2xl shadow-brand/10' : 'border-zinc-200 dark:border-zinc-800 shadow-sm'} bg-white dark:bg-zinc-900 flex flex-col`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand text-white text-xs font-bold px-4 py-1.5 rounded-full flex items-center gap-1">
                  <Zap className="w-3 h-3 fill-current" />
                  MOST POPULAR
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-lg font-bold mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-4xl font-black">${isYearly ? Math.floor(parseInt(plan.price) * 0.8) : plan.price}</span>
                  <span className="text-zinc-500 font-medium">/month</span>
                </div>
                <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                  {plan.description}
                </p>
              </div>

              <div className="flex-grow mb-8">
                <ul className="space-y-4">
                  {plan.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start gap-3 text-sm">
                      <div className="mt-0.5 w-5 h-5 rounded-full bg-brand/10 flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-brand" />
                      </div>
                      <span className="text-zinc-700 dark:text-zinc-300">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a 
                href="/auth?mode=signup" 
                className={`w-full py-4 rounded-2xl font-bold text-center transition-all ${plan.popular ? 'bg-brand text-white hover:bg-brand-dark shadow-lg shadow-brand/20' : 'bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700'}`}
              >
                {plan.buttonText}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
