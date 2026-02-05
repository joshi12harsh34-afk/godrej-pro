'use client';

import { useEffect, useRef, useState } from 'react';
import { Building2, Car, Layers, Home, Shield } from 'lucide-react';

const stats = [
  { icon: Building2, value: 5, suffix: '+ Acres', label: 'Project Area' },
  { icon: Layers, value: 2, suffix: ' Towers', label: 'Total Towers' },
  { icon: Home, value: 15, suffix: '+ Floors', label: 'Tower Height' },
  { icon: Car, value: 5, suffix: ' Types', label: 'Unit Configurations' },
  { icon: Shield, value: 24, suffix: '/7', label: 'Security' },
];

function AnimatedCounter({ value, suffix, isVisible }: { value: number; suffix: string; isVisible: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 2000;
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(value * easeOut));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [value, isVisible]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export function About() {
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
      id="about" 
      className="relative py-24 lg:py-32 bg-ivory"
    >
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Left Content */}
          <div>
            <span 
              className={`inline-block text-champagne text-sm font-semibold tracking-wider uppercase mb-4 transition-all duration-600 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              About the Project
            </span>
            
            <h2 
              className={`font-display text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal leading-tight mb-6 transition-all duration-600 delay-100 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              Experience Unparalleled{' '}
              <span className="text-champagne">Luxury Living</span>
            </h2>
            
            <p 
              className={`text-warmgray text-lg leading-relaxed mb-6 transition-all duration-600 delay-200 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              Welcome to Sigma III GODREJ ARDEN, where modern architecture meets 
              nature-inspired living. Our meticulously designed residences offer spacious 
              layouts, premium finishes, and world-class amenities for the discerning homeowner.
            </p>
            
            <p 
              className={`text-warmgray/80 leading-relaxed mb-8 transition-all duration-600 delay-300 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              Located in the heart of Greater Noida, Sigma III offers excellent connectivity 
              to Delhi NCR while providing a serene and luxurious living environment. Each 
              apartment is crafted with attention to detail, ensuring maximum comfort and 
              elegance for you and your family.
            </p>

            {/* CTA */}
            <div 
              className={`flex items-center gap-4 transition-all duration-600 delay-400 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <a 
                href="#floor-plans"
                className="text-champagne hover:text-champagne-dark font-medium flex items-center gap-2 transition-colors"
              >
                View Floor Plans
                <span className="text-lg">→</span>
              </a>
            </div>
          </div>

          {/* Right Content - Stats */}
          <div className="relative">
            {/* Launch Year Badge */}
            <div 
              className={`absolute -top-4 right-0 lg:right-8 transition-all duration-800 delay-200 ${
                isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
              }`}
            >
              <div className="text-right">
                <span className="font-display text-7xl lg:text-8xl font-bold text-cream">
                  2025
                </span>
                <span className="block text-champagne text-sm font-medium -mt-4 mr-2 uppercase tracking-wider">
                  Launch Year
                </span>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-20">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className={`text-center p-6 bg-white rounded-2xl border border-cream shadow-card hover:shadow-soft hover:-translate-y-1 transition-all duration-500 ${
                      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                    }`}
                    style={{ transitionDelay: `${300 + index * 100}ms` }}
                  >
                    <div className="w-12 h-12 mx-auto mb-4 bg-champagne/10 rounded-xl flex items-center justify-center">
                      <Icon className="w-6 h-6 text-champagne" />
                    </div>
                    <div className="font-display text-2xl lg:text-3xl font-bold text-charcoal mb-1">
                      <AnimatedCounter 
                        value={stat.value} 
                        suffix={stat.suffix} 
                        isVisible={isVisible} 
                      />
                    </div>
                    <div className="text-warmgray text-sm">{stat.label}</div>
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
