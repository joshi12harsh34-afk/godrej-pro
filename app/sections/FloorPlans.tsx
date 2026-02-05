'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Maximize, Bed, Bath, Home, Check } from 'lucide-react';

const floorPlans = [
  {
    id: '2bhk',
    name: '2 BHK + Study',
    area: 1380,
    carpetArea: 980,
    bedrooms: 2,
    bathrooms: 2,
    balconies: 2,
    priceMin: 1.63,
    priceMax: 1.87,
    eoi: 5,
    image: '/images/floor-plan-2bhk.jpg',
    features: ['Spacious Living Room', 'Modular Kitchen', 'Study Room', 'Master Bedroom with Attached Bath'],
  },
  {
    id: '3bhk',
    name: '3 BHK',
    area: 1880,
    carpetArea: 1320,
    bedrooms: 3,
    bathrooms: 3,
    balconies: 2,
    priceMin: 2.20,
    priceMax: 2.72,
    eoi: 7.5,
    image: '/images/3Bhk.png',
    features: ['Large Living Area', 'Dining Space', 'Modular Kitchen', '3 Spacious Bedrooms'],
  },
  {
    id: '3bhk-study',
    name: '3 BHK + Study',
    area: 2110,
    carpetArea: 1480,
    bedrooms: 3,
    bathrooms: 3,
    balconies: 3,
    priceMin: 2.52,
    priceMax: 3.03,
    eoi: 7.5,
    image: '/images/3Bhk+study.png',
    features: ['Premium Layout', 'Home Office Space', 'Large Balconies', 'Luxury Finishes'],
  },
  {
    id: '3bhk-sr',
    name: '3 BHK + SR',
    area: 2400,
    carpetArea: 1680,
    bedrooms: 3,
    bathrooms: 4,
    balconies: 3,
    priceMin: 2.85,
    priceMax: 3.55,
    eoi: 10,
    image: '/images/3Bhk+s.png',
    features: ['Servant Room', 'Premium Specifications', 'Private Elevator Lobby', 'Smart Home Ready'],
  },
  {
    id: '4bhk',
    name: '4 BHK',
    area: 2609,
    carpetArea: 1820,
    bedrooms: 4,
    bathrooms: 4,
    balconies: 4,
    priceMin: 3.10,
    priceMax: 3.75,
    eoi: 10,
    image: '/images/floor-plan-4bhk.jpg',
    features: ['Ultra-Luxury Layout', 'Private Terrace', 'Home Theater Space', 'Premium Smart Features'],
  },
];

export function FloorPlans() {
  const [activeTab, setActiveTab] = useState('2bhk');
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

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
      id="floor-plans"
      className="relative py-24 lg:py-32 bg-ivory"
    >
      <div className="container mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-14">
          <span
            className={`inline-block text-champagne text-sm font-semibold tracking-wider uppercase mb-4 transition-all duration-600 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Room Dimensions
          </span>
          <h2
            className={`font-display text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal transition-all duration-600 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Floor <span className="text-champagne">Plans</span>
          </h2>
        </div>

        {/* Tabs - Client-only to prevent hydration mismatch */}
        {isMounted ? (
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList
              className={`w-full flex flex-wrap justify-center gap-2 mb-12 bg-transparent transition-all duration-600 delay-200 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              {floorPlans.map((plan) => (
                <TabsTrigger
                  key={plan.id}
                  value={plan.id}
                  className="px-5 py-3 text-sm font-medium text-warmgray bg-white border border-cream rounded-xl data-[state=active]:bg-champagne data-[state=active]:text-white data-[state=active]:border-champagne hover:bg-cream transition-all"
                >
                  {plan.name}
                </TabsTrigger>
              ))}
            </TabsList>

            {floorPlans.map((plan) => (
              <TabsContent key={plan.id} value={plan.id} className="mt-0">
                <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
                  {/* Floor Plan Image */}
                  <div
                    className={`relative bg-white rounded-3xl overflow-hidden shadow-luxury p-4 transition-all duration-700 ${
                      isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                    }`}
                  >
                    <div className="relative w-full aspect-[4/3]">
                      <Image
                        src={plan.image}
                        alt={`${plan.name} Floor Plan`}
                        fill
                        loading="lazy"
                        quality={75}
                        className="object-contain rounded-2xl"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                    </div>
                  </div>

                  {/* Details */}
                  <div
                    className={`transition-all duration-700 delay-200 ${
                      isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
                    }`}
                  >
                    <h3 className="font-display text-2xl md:text-3xl font-bold text-charcoal mb-2">
                      {plan.name}
                    </h3>
                    <p className="text-champagne text-lg font-medium mb-6">
                      {plan.area} sq.ft. Super Area
                    </p>

                    {/* Quick Stats */}
                    <div className="grid grid-cols-4 gap-3 mb-8">
                      <div className="text-center p-4 bg-white rounded-xl border border-cream shadow-card">
                        <Maximize className="w-5 h-5 text-champagne mx-auto mb-2" />
                        <span className="block text-charcoal font-semibold text-sm">{plan.carpetArea}</span>
                        <span className="text-warmgray text-xs">Carpet</span>
                      </div>
                      <div className="text-center p-4 bg-white rounded-xl border border-cream shadow-card">
                        <Bed className="w-5 h-5 text-champagne mx-auto mb-2" />
                        <span className="block text-charcoal font-semibold text-sm">{plan.bedrooms}</span>
                        <span className="text-warmgray text-xs">Beds</span>
                      </div>
                      <div className="text-center p-4 bg-white rounded-xl border border-cream shadow-card">
                        <Bath className="w-5 h-5 text-champagne mx-auto mb-2" />
                        <span className="block text-charcoal font-semibold text-sm">{plan.bathrooms}</span>
                        <span className="text-warmgray text-xs">Baths</span>
                      </div>
                      <div className="text-center p-4 bg-white rounded-xl border border-cream shadow-card">
                        <Home className="w-5 h-5 text-champagne mx-auto mb-2" />
                        <span className="block text-charcoal font-semibold text-sm">{plan.balconies}</span>
                        <span className="text-warmgray text-xs">Balconies</span>
                      </div>
                    </div>

                    {/* Features */}
                    <div className="mb-8">
                      <h4 className="text-charcoal font-semibold mb-4">Key Features</h4>
                      <ul className="space-y-3">
                        {plan.features.map((feature, index) => (
                          <li key={index} className="flex items-center gap-3 text-warmgray">
                            <Check className="w-5 h-5 text-champagne flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Price */}
                    <div className="p-6 bg-champagne/10 rounded-2xl border border-champagne/30 mb-6">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-warmgray text-sm">Price Range</span>
                        <span className="text-warmgray text-sm">EOI Amount</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-display text-2xl font-bold text-champagne">
                          ₹{plan.priceMin} - {plan.priceMax} Cr
                        </span>
                        <span className="font-semibold text-charcoal">
                          ₹{plan.eoi} Lakhs
                        </span>
                      </div>
                    </div>

                    {/* CTA */}
                    <a
                      href="#contact"
                      className="inline-flex items-center justify-center w-full sm:w-auto px-8 py-4 bg-champagne text-white font-semibold rounded-xl hover:bg-champagne-dark transition-all hover:scale-105 hover:shadow-champagne"
                    >
                      Enquire Now
                    </a>
                  </div>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        ) : (
          // SSR fallback - show first floor plan without tabs
          <div className="w-full">
            <div className="w-full flex flex-wrap justify-center gap-2 mb-12 bg-transparent">
              {floorPlans.map((plan) => (
                <div
                  key={plan.id}
                  className="px-5 py-3 text-sm font-medium text-warmgray bg-white border border-cream rounded-xl"
                >
                  {plan.name}
                </div>
              ))}
            </div>
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
              <div className="relative bg-white rounded-3xl overflow-hidden shadow-luxury p-4">
                <div className="relative w-full aspect-[4/3]">
                  <Image
                    src={floorPlans[0].image}
                    alt={`${floorPlans[0].name} Floor Plan`}
                    fill
                    loading="lazy"
                    quality={85}
                    className="object-contain rounded-2xl"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </div>
              <div>
                <h3 className="font-display text-2xl md:text-3xl font-bold text-charcoal mb-2">
                  {floorPlans[0].name}
                </h3>
                <p className="text-champagne text-lg font-medium mb-6">
                  {floorPlans[0].area} sq.ft. Super Area
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
