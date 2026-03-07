import React from 'react';
import { Camera, Menu, X, Sun, Moon } from 'lucide-react';
import { motion } from 'motion/react';

interface NavbarProps {
  onStart: () => void;
  onLogout: () => void;
}

export default function Navbar({ onStart, onLogout }: NavbarProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [isDark, setIsDark] = React.useState(false);

  React.useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <div className="bg-brand p-1.5 rounded-lg">
              <Camera className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight">Product Photo Studio</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex gap-6 text-sm font-medium text-zinc-600 dark:text-zinc-400">
              <a href="#features" className="hover:text-brand transition-colors">Features</a>
              <a href="#gallery" className="hover:text-brand transition-colors">Gallery</a>
              <a href="#pricing" className="hover:text-brand transition-colors">Pricing</a>
            </div>
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setIsDark(!isDark)}
                className="p-2 text-zinc-600 dark:text-zinc-400 hover:text-brand transition-colors"
              >
                {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <button 
                onClick={onLogout}
                className="text-sm font-medium px-4 py-2 hover:text-red-500 transition-colors"
              >
                Logout
              </button>
              <button 
                onClick={onStart}
                className="bg-brand hover:bg-brand-dark text-white text-sm font-medium px-5 py-2.5 rounded-full transition-all shadow-lg shadow-brand/20"
              >
                Get Started
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <button 
              onClick={() => setIsDark(!isDark)}
              className="p-2 text-zinc-600 dark:text-zinc-400"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-zinc-600 dark:text-zinc-400">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 px-4 pt-2 pb-6 flex flex-col gap-4"
        >
          <a href="#features" onClick={() => setIsOpen(false)} className="text-lg font-medium py-2">Features</a>
          <a href="#gallery" onClick={() => setIsOpen(false)} className="text-lg font-medium py-2">Gallery</a>
          <a href="#pricing" onClick={() => setIsOpen(false)} className="text-lg font-medium py-2">Pricing</a>
          <hr className="border-zinc-100 dark:border-zinc-800" />
          <button onClick={onLogout} className="text-lg font-medium py-2 text-left text-red-500">Logout</button>
          <button onClick={onStart} className="bg-brand text-white text-center py-3 rounded-xl font-medium">Get Started</button>
        </motion.div>
      )}
    </nav>
  );
}
