'use client';

import { useEffect, useRef, useState } from 'react';
import { MapPin, Train, Hospital, School, ShoppingBag, Plane, Navigation, ExternalLink } from 'lucide-react';

const landmarks = [
  { icon: Train, name: 'Sigma III Metro', distance: '500m', type: 'Transport' },
  { icon: Hospital, name: 'Yatharth Hospital', distance: '2km', type: 'Healthcare' },
  { icon: School, name: 'Delhi Public School', distance: '3km', type: 'Education' },
  { icon: ShoppingBag, name: 'Ansal Plaza', distance: '4km', type: 'Shopping' },
  { icon: Navigation, name: 'Noida-Greater Noida Expressway', distance: '1km', type: 'Connectivity' },
  { icon: Plane, name: 'Jewar Airport', distance: '25km', type: 'Airport' },
];

export function Location() {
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
      id="location"
      className="relative py-24 lg:py-32 bg-cream"
    >
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Map */}
          <div
            className={`relative transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            <div className="relative rounded-3xl overflow-hidden shadow-luxury">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3507.857826296494!2d77.5031!3d28.4744!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDI4JzI3LjgiTiA3N8KwMzAnMTEuMiJF!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Sigma III Location"
                className="rounded-3xl"
              />
            </div>
            
            {/* Address Card */}
            <div className="absolute -bottom-6 left-6 right-6 lg:left-8 lg:right-auto lg:w-80 bg-white rounded-2xl p-6 shadow-luxury border border-cream">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-champagne/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-champagne" />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-charcoal mb-1">
                    Sigma III, Greater Noida
                  </h4>
                  <p className="text-warmgray text-sm">
                    Uttar Pradesh 201310, India
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div className="lg:pl-8 pt-8 lg:pt-0">
            <span
              className={`inline-block text-champagne text-sm font-semibold tracking-wider uppercase mb-4 transition-all duration-600 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              Prime Location
            </span>
            
            <h2
              className={`font-display text-3xl md:text-4xl font-bold text-charcoal leading-tight mb-6 transition-all duration-600 delay-100 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              Strategic Location with{' '}
              <span className="text-champagne">Excellent Connectivity</span>
            </h2>
            
            <p
              className={`text-warmgray leading-relaxed mb-8 transition-all duration-600 delay-200 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              Sigma III GODREJ ARDEN is strategically located in the heart of Greater Noida, 
              offering seamless connectivity to Delhi NCR. With the metro station just 500 meters away 
              and major highways within reach, commuting is effortless.
            </p>

            {/* Landmarks Grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              {landmarks.map((landmark, index) => {
                const Icon = landmark.icon;
                return (
                  <div
                    key={landmark.name}
                    className={`flex items-center gap-4 p-4 bg-white rounded-xl border border-cream shadow-card hover:shadow-soft hover:border-champagne/30 transition-all duration-500 ${
                      isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
                    }`}
                    style={{ transitionDelay: `${300 + index * 100}ms` }}
                  >
                    <div className="w-10 h-10 bg-champagne/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-champagne" />
                    </div>
                    <div>
                      <span className="block text-charcoal font-medium text-sm">{landmark.name}</span>
                      <span className="text-champagne text-sm">{landmark.distance}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* CTA */}
            <div
              className={`mt-8 transition-all duration-600 delay-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <a
                href="https://maps.google.com/?q=Sigma+III+Greater+Noida"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-champagne hover:text-champagne-dark font-medium transition-colors"
              >
                <MapPin className="w-5 h-5" />
                View on Google Maps
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
