import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Sarah Jenkins",
    role: "E-commerce Seller",
    content: "This tool replaced my product photoshoots. I can now generate 50+ high-quality images in the time it used to take to set up one scene.",
    avatar: "https://i.pravatar.cc/150?u=sarah"
  },
  {
    name: "Marcus Chen",
    role: "Shopify Brand Owner",
    content: "Our product images now look like a professional studio. The lighting and shadows are so realistic, our customers can't tell the difference.",
    avatar: "https://i.pravatar.cc/150?u=marcus"
  },
  {
    name: "Elena Rodriguez",
    role: "Digital Marketer",
    content: "Perfect for ads and social media. We've seen a 40% increase in CTR since we started using AI-generated lifestyle photos for our campaigns.",
    avatar: "https://i.pravatar.cc/150?u=elena"
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-zinc-50 dark:bg-zinc-900/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold mb-4">Loved by creators and brands</h2>
          <div className="flex items-center justify-center gap-1 text-amber-500">
            {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
            <span className="ml-2 text-zinc-900 dark:text-white font-bold">4.9/5 from 2,000+ reviews</span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm relative"
            >
              <Quote className="absolute top-6 right-8 w-12 h-12 text-zinc-100 dark:text-zinc-800 -z-0" />
              <div className="relative z-10">
                <p className="text-zinc-700 dark:text-zinc-300 italic mb-8 leading-relaxed">
                  "{t.content}"
                </p>
                <div className="flex items-center gap-4">
                  <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full border-2 border-brand/20" />
                  <div>
                    <div className="font-bold text-zinc-900 dark:text-white">{t.name}</div>
                    <div className="text-xs text-zinc-500 font-medium">{t.role}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
