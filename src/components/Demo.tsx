import React from 'react';
import { motion } from 'motion/react';
import { Upload, Layout, Sparkles } from 'lucide-react';

const steps = [
  {
    number: "1",
    title: "Upload Product",
    description: "Drag & Drop your product image. Our AI handles the background removal automatically.",
    icon: Upload,
    color: "bg-blue-500"
  },
  {
    number: "2",
    title: "Choose Scene",
    description: "Select from Studio, Lifestyle, Nature, or Luxury environments to match your brand.",
    icon: Layout,
    color: "bg-purple-500"
  },
  {
    number: "3",
    title: "Generate AI Photo",
    description: "Get instant professional product images with realistic lighting and shadows.",
    icon: Sparkles,
    color: "bg-brand"
  }
];

export default function Demo() {
  return (
    <section className="py-24 bg-zinc-50 dark:bg-zinc-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold mb-4">See the Magic in Seconds</h2>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            Our powerful AI engine transforms simple snapshots into high-end marketing assets in three simple steps.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative p-8 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-xl transition-all group"
            >
              <div className={`w-14 h-14 ${step.color} rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                <step.icon className="w-7 h-7" />
              </div>
              <div className="absolute top-8 right-8 text-4xl font-black text-zinc-100 dark:text-zinc-800 pointer-events-none">
                0{step.number}
              </div>
              <h3 className="text-xl font-bold mb-3">{step.title}</h3>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Animated Preview Mockup */}
        <div className="mt-20 relative max-w-4xl mx-auto">
          <div className="aspect-video bg-zinc-200 dark:bg-zinc-800 rounded-3xl overflow-hidden shadow-2xl border-8 border-white dark:border-zinc-900">
            <div className="absolute inset-0 flex items-center justify-center">
               <div className="text-center">
                 <div className="inline-block p-4 rounded-full bg-brand/10 text-brand mb-4 animate-bounce">
                   <Sparkles className="w-8 h-8" />
                 </div>
                 <div className="text-xl font-bold">AI Rendering in Progress...</div>
                 <div className="mt-2 w-48 h-1.5 bg-zinc-100 dark:bg-zinc-700 rounded-full mx-auto overflow-hidden">
                   <motion.div 
                    initial={{ x: "-100%" }}
                    animate={{ x: "100%" }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                    className="w-full h-full bg-brand"
                   />
                 </div>
               </div>
            </div>
            <img 
              src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=1200" 
              alt="Demo Preview" 
              className="w-full h-full object-cover opacity-30"
            />
          </div>
          
          {/* Floating UI Badges */}
          <div className="absolute -top-6 -right-6 bg-white dark:bg-zinc-900 p-4 rounded-2xl shadow-xl border border-zinc-200 dark:border-zinc-800 hidden md:block">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-green-500/10 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              </div>
              <span className="text-sm font-bold">8K Resolution Ready</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
