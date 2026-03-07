import React from 'react';
import { motion } from 'motion/react';
import { Sun, Image, User, Maximize, Zap } from 'lucide-react';

const features = [
  {
    title: "AI Studio Lighting",
    description: "Realistic shadows and reflections that adapt to your product's shape and material.",
    icon: Sun,
    color: "text-amber-500",
    bg: "bg-amber-500/10"
  },
  {
    title: "Smart Background Engine",
    description: "Replace backgrounds instantly with AI-generated scenes that match your product's perspective.",
    icon: Image,
    color: "text-blue-500",
    bg: "bg-blue-500/10"
  },
  {
    title: "Avatar + Product Mode",
    description: "Generate lifestyle photos with AI models holding or wearing your products seamlessly.",
    icon: User,
    color: "text-purple-500",
    bg: "bg-purple-500/10"
  },
  {
    title: "Aspect Ratio Optimization",
    description: "Generate images optimized for Instagram, TikTok, Amazon, and high-conversion ads.",
    icon: Maximize,
    color: "text-emerald-500",
    bg: "bg-emerald-500/10"
  },
  {
    title: "Ultra HD Export",
    description: "Export your final images in up to 8K quality, perfect for large-scale print and high-res web.",
    icon: Zap,
    color: "text-brand",
    bg: "bg-brand/10"
  }
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-zinc-50 dark:bg-zinc-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-3xl lg:text-5xl font-bold mb-4">Powerful AI Studio Tools</h2>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            Everything you need to create professional product photography without the expensive studio costs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-xl transition-all"
            >
              <div className={`w-12 h-12 ${feature.bg} ${feature.color} rounded-xl flex items-center justify-center mb-6`}>
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
          
          {/* Special Feature Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 bg-brand rounded-3xl shadow-xl shadow-brand/20 flex flex-col justify-between text-white"
          >
            <div>
              <h3 className="text-2xl font-bold mb-4">Ready to boost your conversion?</h3>
              <p className="opacity-90 leading-relaxed mb-6">
                Join 10,000+ brands using AI to scale their content production.
              </p>
            </div>
            <a 
              href="/auth?mode=signup" 
              className="bg-white text-brand px-6 py-3 rounded-xl font-bold text-center hover:bg-zinc-100 transition-colors"
            >
              Get Started Now
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
