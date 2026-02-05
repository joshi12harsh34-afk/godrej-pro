'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Home, IndianRupee } from 'lucide-react';
import { Button } from '@/components/ui/button';

const unitTypes = [
  {
    name: '2 BHK + Study',
    area: 1380,
    priceMin: 1.63,
    priceMax: 1.87,
    eoi: 5,
    features: ['2 Bedrooms', 'Study Room', '2 Bathrooms', '2 Balconies'],
    popular: false,
  },
  {
    name: '3 BHK',
    area: 1880,
    priceMin: 2.20,
    priceMax: 2.72,
    eoi: 7.5,
    features: ['3 Bedrooms', '3 Bathrooms', '2 Balconies', 'Spacious Living'],
    popular: true,
  },
  {
    name: '3 BHK + Study',
    area: 2110,
    priceMin: 2.52,
    priceMax: 3.03,
    eoi: 7.5,
    features: ['3 Bedrooms', 'Study Room', '3 Bathrooms', '3 Balconies'],
    popular: false,
  },
  {
    name: '3 BHK + SR',
    area: 2400,
    priceMin: 2.85,
    priceMax: 3.55,
    eoi: 10,
    features: ['3 Bedrooms', 'Servant Room', '4 Bathrooms', 'Private Lobby'],
    popular: false,
  },
  {
    name: '4 BHK',
    area: 2609,
    priceMin: 3.10,
    priceMax: 3.75,
    eoi: 10,
    features: ['4 Bedrooms', '4 Bathrooms', 'Private Terrace', 'Smart Home'],
    popular: false,
  },
];

const paymentPlan = [
  { percentage: 30, label: 'Initial Payment', description: 'On Booking' },
  { percentage: 40, label: 'During Construction', description: 'Milestone Based' },
  { percentage: 30, label: 'Near Possession', description: 'On Completion' },
];

export function Pricing() {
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

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="pricing"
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
            Pricing & Payment Plans
          </span>
          <h2
            className={`font-display text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal mb-4 transition-all duration-600 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Transparent <span className="text-champagne">Pricing</span>
          </h2>
          <p
            className={`text-warmgray max-w-2xl mx-auto transition-all duration-600 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Choose from our range of thoughtfully designed apartments with flexible payment options
          </p>
        </div>

        {/* Unit Types Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {unitTypes.map((unit, index) => (
            <div
              key={unit.name}
              className={`relative bg-white rounded-3xl p-6 border-2 transition-all duration-500 hover:-translate-y-2 hover:shadow-luxury ${
                unit.popular
                  ? 'border-champagne shadow-soft'
                  : 'border-cream hover:border-champagne/50'
              } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${300 + index * 100}ms` }}
            >
              {/* Popular Badge */}
              {unit.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-champagne text-white text-xs font-semibold rounded-full shadow-champagne">
                  Most Popular
                </div>
              )}

              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-display text-xl font-semibold text-charcoal">
                    {unit.name}
                  </h3>
                  <p className="text-warmgray text-sm">{unit.area} sq.ft.</p>
                </div>
                <div className="w-10 h-10 bg-champagne/10 rounded-xl flex items-center justify-center">
                  <Home className="w-5 h-5 text-champagne" />
                </div>
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-baseline gap-1">
                  <IndianRupee className="w-5 h-5 text-champagne" />
                  <span className="font-display text-2xl font-bold text-charcoal">
                    {unit.priceMin} - {unit.priceMax}
                  </span>
                  <span className="text-warmgray">Cr</span>
                </div>
                <p className="text-warmgray/70 text-sm">
                  EOI: ₹{unit.eoi} Lakhs
                </p>
              </div>

              {/* Features */}
              <ul className="space-y-2 mb-6">
                {unit.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-warmgray text-sm">
                    <Check className="w-4 h-4 text-champagne flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Button
                onClick={scrollToContact}
                className={`w-full py-5 rounded-xl font-semibold transition-all ${
                  unit.popular
                    ? 'bg-champagne text-white hover:bg-champagne-dark hover:shadow-champagne'
                    : 'bg-charcoal text-white hover:bg-charcoal-light'
                }`}
              >
                Enquire Now
              </Button>
            </div>
          ))}
        </div>

        {/* Payment Plan */}
      
          {/* Subtle Background Accent */}
          {/* <div className="absolute top-0 right-0  bg-champagne/3  blur-3xl -translate-y-1/2 translate-x-1/2" /> */}

  
<div className="container mx-auto px-6 lg:px-12">

          <div className="relative text-center pt-6 border-t border-cream">
          <div className="relative text-center mb-10">
            <span className="inline-flex items-center gap-2 text-champagne text-xs font-semibold tracking-wider uppercase mb-3 px-3 py-1.5 bg-champagne/10 rounded-full">
              <span className="w-1 h-1 bg-champagne rounded-full" />
              Payment Options
            </span>
            <h3 className="font-display text-3xl md:text-4xl font-bold text-charcoal mb-2">
              Flexible Payment Plan
            </h3>
            <p className="text-warmgray text-base max-w-xl mx-auto">
              Choose a payment schedule that works for you
            </p>
          </div>
          <div className="relative grid md:grid-cols-3 gap-6 mb-8">
            {paymentPlan.map((step, index) => (
              <div key={step.label} className="relative group">
                {/* Connector Line */}
                {index < paymentPlan.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 z-0">
                    <div className="flex items-center">
                      <div className="w-8 h-px bg-gradient-to-r from-champagne/20 to-transparent" />
                      <div className="w-1.5 h-1.5 bg-champagne/30 rounded-full -ml-0.5" />
                    </div>
                  </div>
                )}
                
                <div className="relative bg-white rounded-xl p-6 lg:p-8 text-center border border-cream hover:border-champagne/40 transition-all duration-300 hover:shadow-luxury hover:-translate-y-1 shadow-soft">
                  {/* Percentage Badge */}
                  <div className="relative inline-flex items-center justify-center mb-5">
                    <div className="absolute inset-0 bg-champagne/8 rounded-full blur-lg" />
                    <div className="relative w-16 h-16 bg-gradient-to-br from-champagne/12 to-champagne/5 rounded-full flex items-center justify-center border border-champagne/20 shadow-sm group-hover:border-champagne/30 group-hover:shadow-champagne transition-all duration-300">
                      <span className="font-display text-2xl font-bold text-champagne">
                        {step.percentage}%
                      </span>
                    </div>
                  </div>
                  
                  {/* Content */}
                  <h4 className="font-display text-lg font-bold text-charcoal mb-1.5">
                    {step.label}
                  </h4>
                  <p className="text-warmgray text-sm font-medium">
                    {step.description}
                  </p>
                  
                  {/* Decorative Accent */}
                  <div className="mt-4 flex items-center justify-center">
                    <div className="w-6 h-px bg-gradient-to-r from-transparent via-champagne/40 to-transparent" />
                    <div className="w-1 h-1 bg-champagne/50 rounded-full mx-1" />
                    <div className="w-6 h-px bg-gradient-to-r from-transparent via-champagne/40 to-transparent" />
                  </div>
                </div>
              </div>
            ))}
          </div>
            <p className="text-warmgray/60 text-xs font-medium">
              * GST, IFMS, Lease Rent, AMC & other charges extra as applicable
            </p>
          </div>
</div>
          {/* Additional Charges Note */}
      </div>
    </section>
  );
}
