'use client';

import { useEffect, useRef, useState } from 'react';
import { Waves, Dumbbell, Users, TreePine, Shield, Smartphone } from 'lucide-react';

const amenities = [
  {
    icon: Waves,
    title: 'Swimming Pool',
    description: 'Temperature-controlled infinity pool with dedicated kids\' pool area for year-round enjoyment.',
  },
  {
    icon: Dumbbell,
    title: 'Fitness Center',
    description: 'State-of-the-art gym with personal training facilities and modern equipment.',
  },
  {
    icon: Users,
    title: 'Clubhouse',
    description: 'Premium community space for events, gatherings, and social activities.',
  },
  {
    icon: TreePine,
    title: 'Landscaped Gardens',
    description: 'Beautifully designed green spaces with walking trails and seating areas.',
  },
  {
    icon: Shield,
    title: '24/7 Security',
    description: 'CCTV surveillance and trained security personnel for your safety.',
  },
  {
    icon: Smartphone,
    title: 'Smart Home',
    description: 'Home automation system for lighting, AC, and security control.',
  },
];

export function Amenities() {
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
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="amenities"
      className="relative py-24 lg:py-32 bg-ivory"
    >
      <div className="container mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <span
            className={`inline-block text-champagne text-sm font-semibold tracking-wider uppercase mb-4 transition-all duration-600 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            World-Class Amenities
          </span>
          <h2
            className={`font-display text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal mb-4 transition-all duration-600 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Everything You <span className="text-champagne">Need</span>
          </h2>
          <p
            className={`text-warmgray max-w-2xl mx-auto transition-all duration-600 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Experience a lifestyle of comfort and convenience with our comprehensive range of amenities
          </p>
        </div>

        {/* Amenities Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {amenities.map((amenity, index) => {
            const Icon = amenity.icon;
            return (
              <div
                key={amenity.title}
                className={`group p-8 bg-white rounded-3xl border border-cream shadow-card hover:shadow-soft hover:border-champagne/30 transition-all duration-500 hover:-translate-y-1 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${300 + index * 100}ms` }}
              >
                {/* Icon */}
                <div className="w-16 h-16 mb-6 bg-champagne/10 rounded-2xl flex items-center justify-center group-hover:bg-champagne/20 transition-colors duration-300">
                  <Icon className="w-8 h-8 text-champagne" />
                </div>

                {/* Content */}
                <h3 className="font-display text-xl font-semibold text-charcoal mb-3">
                  {amenity.title}
                </h3>
                <p className="text-warmgray leading-relaxed">
                  {amenity.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Additional Features Banner */}
        <div
          className={`mt-16 p-10 lg:p-14 bg-charcoal rounded-3xl transition-all duration-700 delay-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <span className="block font-display text-4xl lg:text-5xl font-bold text-champagne mb-2">50+</span>
              <span className="text-white/70">Premium Amenities</span>
            </div>
            <div>
              <span className="block font-display text-4xl lg:text-5xl font-bold text-champagne mb-2">5</span>
              <span className="text-white/70">Acres of Green Space</span>
            </div>
            <div>
              <span className="block font-display text-4xl lg:text-5xl font-bold text-champagne mb-2">100%</span>
              <span className="text-white/70">Power Backup</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
