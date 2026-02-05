'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { MapPin, Building, Trees, Shield } from 'lucide-react';

const highlights = [
  {
    icon: MapPin,
    title: 'Prime Location',
    description: 'Strategically located in Sigma III, Greater Noida with excellent connectivity to Delhi NCR via metro and expressways.',
  },
  {
    icon: Building,
    title: 'Modern Architecture',
    description: 'Contemporary design with sustainable building practices and energy-efficient systems for a greener tomorrow.',
  },
  {
    icon: Trees,
    title: 'Luxury Amenities',
    description: 'World-class clubhouse, swimming pool, fully-equipped gym, and beautifully landscaped gardens.',
  },
  {
    icon: Shield,
    title: 'Smart Living',
    description: 'Home automation features and 24/7 security with CCTV surveillance for your peace of mind.',
  },
];

export function Highlights() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      id="highlights" 
      className="relative py-24 lg:py-32 bg-cream overflow-hidden"
    >
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Image */}
          <div 
            className={`relative transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            <div className="relative rounded-3xl overflow-hidden shadow-luxury h-[500px] lg:h-[600px]">
              <Image
                src="/images/highlight-img.jpg"
                alt="Luxury Balcony View"
                fill
                loading="lazy"
                quality={75}
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Subtle overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/20 via-transparent to-transparent" />
            </div>
            
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -right-6 lg:right-8 bg-champagne rounded-2xl p-6 shadow-champagne">
              <div className="text-white">
                <span className="block text-4xl font-display font-bold">5+</span>
                <span className="text-sm font-medium">Acres of Green</span>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div className="lg:pl-8">
            <span 
              className={`inline-block text-champagne text-sm font-semibold tracking-wider uppercase mb-4 transition-all duration-600 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              Property Highlights
            </span>
            
            <h2 
              className={`font-display text-3xl md:text-4xl font-bold text-charcoal leading-tight mb-8 transition-all duration-600 delay-100 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              Why Choose{' '}
              <span className="text-champagne">Sigma III?</span>
            </h2>

            {/* Highlights Grid */}
            <div className="grid sm:grid-cols-2 gap-5">
              {highlights.map((highlight, index) => {
                const Icon = highlight.icon;
                return (
                  <div
                    key={highlight.title}
                    className={`group p-6 bg-white rounded-2xl border border-cream shadow-card hover:shadow-soft hover:border-champagne/30 transition-all duration-500 hover:-translate-y-1 ${
                      isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
                    }`}
                    style={{ transitionDelay: `${200 + index * 100}ms` }}
                  >
                    <div className="w-12 h-12 mb-4 bg-champagne/10 rounded-xl flex items-center justify-center group-hover:bg-champagne/20 transition-colors">
                      <Icon className="w-6 h-6 text-champagne" />
                    </div>
                    <h3 className="font-display text-xl font-semibold text-charcoal mb-2">
                      {highlight.title}
                    </h3>
                    <p className="text-warmgray text-sm leading-relaxed">
                      {highlight.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
