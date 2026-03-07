import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';

interface CTAProps {
  onStart: () => void;
}

export default function CTA({ onStart }: CTAProps) {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-brand -z-10" />
      <div className="absolute top-0 left-0 w-full h-full -z-10 opacity-20">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-white blur-[120px] rounded-full" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-black blur-[120px] rounded-full" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md mb-8">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-bold uppercase tracking-widest">Limited Time Offer</span>
          </div>
          <h2 className="text-4xl lg:text-6xl font-bold mb-8 tracking-tight">
            Start Creating Professional Product Photos Today
          </h2>
          <p className="text-xl opacity-90 mb-12 max-w-2xl mx-auto leading-relaxed">
            Join thousands of brands who have already transformed their product photography workflow with AI.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={onStart}
              className="bg-white text-brand px-10 py-5 rounded-full font-bold text-xl hover:bg-zinc-100 transition-all shadow-2xl flex items-center justify-center gap-2 group"
            >
              Create Free Account
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>
            <a 
              href="/auth" 
              className="bg-brand-dark/50 backdrop-blur-md border border-white/20 text-white px-10 py-5 rounded-full font-bold text-xl hover:bg-brand-dark transition-all flex items-center justify-center"
            >
              Login to Studio
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
