import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Music } from './pages/Music';
import { About } from './pages/About';
import { Connect } from './pages/Connect';

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<string>('home');

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#/', '').replace('#', '');
      if (['home', 'music', 'about', 'connect'].includes(hash)) {
        setCurrentRoute(hash);
      } else if (!hash) {
        setCurrentRoute('home');
      }
    };

    // Initial check
    handleHashChange();

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleRouteChange = (route: string) => {
    setCurrentRoute(route);
    window.location.hash = `/${route}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#0D0B0A] text-[#F2EDE8] flex flex-col font-sans selection:bg-[#FF6B1A] selection:text-[#0D0B0A]">
      <Navbar currentRoute={currentRoute} onRouteChange={handleRouteChange} />

      <main className="flex-grow">
        {currentRoute === 'home' && <Home onRouteChange={handleRouteChange} />}
        {currentRoute === 'music' && <Music onRouteChange={handleRouteChange} />}
        {currentRoute === 'about' && <About onRouteChange={handleRouteChange} />}
        {currentRoute === 'connect' && <Connect onRouteChange={handleRouteChange} />}
      </main>

      <Footer onRouteChange={handleRouteChange} />
    </div>
  );
}
