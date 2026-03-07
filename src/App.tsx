import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Demo from './components/Demo';
import Gallery from './components/Gallery';
import Features from './components/Features';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Footer from './components/Footer';
import Studio from './components/Studio';
import Auth from './components/Auth';
import { useAuth } from './contexts/AuthContext';
import { signOut } from 'firebase/auth';
import { auth } from './firebase';

export default function App() {
  const { user } = useAuth();
  const [view, setView] = useState<'landing' | 'studio'>('landing');

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  if (!user) {
    return <Auth />;
  }

  if (view === 'studio') {
    return <Studio onBack={() => setView('landing')} onLogout={handleLogout} />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onStart={() => setView('studio')} onLogout={handleLogout} />
      <main className="flex-grow">
        <Hero onStart={() => setView('studio')} />
        <Demo />
        <Gallery />
        <Features />
        <Pricing />
        <Testimonials />
        <CTA onStart={() => setView('studio')} />
      </main>
      <Footer />
    </div>
  );
}
