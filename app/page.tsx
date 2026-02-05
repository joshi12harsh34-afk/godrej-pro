'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/sections/Hero';
import { About } from '@/sections/About';
import { Highlights } from '@/sections/Highlights';

// Dynamically import below-the-fold sections to improve initial load
const FloorPlans = dynamic(() => import('@/sections/FloorPlans').then(mod => ({ default: mod.FloorPlans })), {
  loading: () => <div className="min-h-[600px]" />,
});
const Gallery = dynamic(() => import('@/sections/Gallery').then(mod => ({ default: mod.Gallery })), {
  loading: () => <div className="min-h-[600px]" />,
});
const Amenities = dynamic(() => import('@/sections/Amenities').then(mod => ({ default: mod.Amenities })), {
  loading: () => <div className="min-h-[600px]" />,
});
const Location = dynamic(() => import('@/sections/Location').then(mod => ({ default: mod.Location })), {
  loading: () => <div className="min-h-[600px]" />,
});
const Pricing = dynamic(() => import('@/sections/Pricing').then(mod => ({ default: mod.Pricing })), {
  loading: () => <div className="min-h-[600px]" />,
});
const Contact = dynamic(() => import('@/sections/Contact').then(mod => ({ default: mod.Contact })), {
  loading: () => <div className="min-h-[600px]" />,
});
const Footer = dynamic(() => import('@/sections/Footer').then(mod => ({ default: mod.Footer })), {
  loading: () => <div className="min-h-[200px]" />,
});
const FloatingCTAs = dynamic(() => import('@/components/FloatingCTAs').then(mod => ({ default: mod.FloatingCTAs })));
const Toaster = dynamic(() => import('@/components/ui/sonner').then(mod => ({ default: mod.Toaster })), {
  ssr: false,
});

export default function Home() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrollY(window.scrollY);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-ivory text-charcoal overflow-x-hidden">
      <Navbar scrollY={scrollY} />
      
      <main>
        <Hero />
        <About />
        <Highlights />
        <FloorPlans />
        <Gallery />
        <Amenities />
        <Location />
        {/* <Testimonials /> */}
        <Pricing />
        <Contact />
      </main>
      
      <Footer />
      <FloatingCTAs />
      <Toaster 
        position="top-center"
        toastOptions={{
          style: {
            background: '#FAF9F6',
            border: '1px solid #E8E0D4',
            color: '#2D2A26',
          },
        }}
      />
    </div>
  );
}

