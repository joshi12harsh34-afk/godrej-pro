'use client';

import { useEffect, useState } from 'react';
import { MapPin, Phone, Calendar, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ScheduleVisitModal } from '@/components/ScheduleVisitModal';

export function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isVisitModalOpen, setIsVisitModalOpen] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const scrollToFloorPlans = () => {
    const element = document.getElementById('floor-plans');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/bannerimgg (1).jpg"
          alt="Sigma III GODREJ ARDEN"
          fill
          priority
          quality={75}
          className="object-cover"
          sizes="100vw"
          fetchPriority="high"
        />
        {/* Soft gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/40 via-charcoal/20 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative min-h-screen flex items-center bg-black/[38%]">
        <div className="container mx-auto px-6 lg:px-12 pt-24" style={{paddingTop: '0p'}}>
          <div className="max-w-2xl">
            {/* Badge */}
            <div 
              className={`inline-flex items-center gap-2 px-4 py-2 bg-white/15 backdrop-blur-sm rounded-full mb-6 border border-white/20 transition-all duration-700 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              <span className="w-2 h-2 bg-champagne rounded-full animate-pulse" />
              <span className="text-white text-sm font-medium">Pre-Launch Offer Available</span>
            </div>

            {/* Heading */}
            <h1 
              className={`font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4 transition-all duration-700 delay-100 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              GODREJ ARDEN at{' '}
              <span className="text-champagne-light">Sigma III</span>
            </h1>

            {/* Subheading */}
            <p 
              className={`text-xl md:text-2xl text-white/90 font-light mb-2 transition-all duration-700 delay-200 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              Premium 2, 3 & 4 BHK Apartments
            </p>

            {/* Location */}
            <div 
              className={`flex items-center gap-2 text-white/80 mb-8 transition-all duration-700 delay-300 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              <MapPin className="w-5 h-5 text-champagne" />
              <span className="text-lg">Sigma III, Greater Noida</span>
            </div>

            {/* Price */}
            <div 
              className={`mb-10 transition-all duration-700 delay-400 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              <span className="text-white/70 text-sm uppercase tracking-wider">Starting from</span>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl md:text-5xl font-display font-bold text-champagne-light">
                  ₹1.63 Cr*
                </span>
                <span className="text-white/60">onwards</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div 
              className={`flex flex-col sm:flex-row gap-4 transition-all duration-700 delay-500 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              <Button
                onClick={() => setIsVisitModalOpen(true)}
                className="bg-champagne hover:bg-champagne-dark text-white font-semibold px-8 py-6 rounded-xl flex items-center justify-center gap-2 transition-all hover:scale-105 hover:shadow-champagne"
              >
                <Calendar className="w-5 h-5" />
                Schedule a Visit
                <ArrowRight className="w-4 h-4" />
              </Button>
              <ScheduleVisitModal open={isVisitModalOpen} onOpenChange={setIsVisitModalOpen} />
              <Button
                onClick={scrollToFloorPlans}
                variant="outline"
                className="border-2 border-white/60 text-white bg-white/10 px-8 py-6 rounded-xl flex items-center justify-center gap-2 transition-all backdrop-blur-sm"
              >
                <Phone className="w-5 h-5" />
                View Floor Plans
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* RERA Badge - Bottom Right */}
      <div className="absolute bottom-8 right-6 lg:right-12 z-10">
        <div 
          className={`bg-white/90 backdrop-blur-sm rounded-xl px-5 py-3 shadow-luxury border border-cream transition-all duration-700 delay-600 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <p className="text-xs text-warmgray uppercase tracking-wider">RERA Registration No.</p>
          <p className="text-sm font-semibold text-charcoal font-mono">UPRERAPRJ110163/08/2025</p>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:block">
        <div 
          className={`flex flex-col items-center gap-2 transition-all duration-700 delay-700 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <span className="text-white/60 text-xs uppercase tracking-widest">Scroll</span>
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-white/60 rounded-full animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
}
