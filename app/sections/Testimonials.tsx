'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Rajesh Sharma',
    role: 'Business Owner',
    image: '/images/testimonial-1.jpg',
    quote: 'Sigma III Residences exceeded all our expectations. The attention to detail in every corner of our apartment is remarkable. From the premium fittings to the thoughtful layout, everything speaks of quality.',
    rating: 5,
  },
  {
    name: 'Priya Gupta',
    role: 'IT Professional',
    image: '/images/testimonial-2.jpg',
    quote: "The amenities here are world-class. My family loves the swimming pool and the clubhouse facilities. It's like living in a 5-star resort every day.",
    rating: 5,
  },
  {
    name: 'Amit Patel',
    role: 'Investor',
    image: '/images/testimonial-3.jpg',
    quote: 'Great returns on investment. The location is perfect and the construction quality is top-notch. I would highly recommend this to anyone looking for a premium property.',
    rating: 5,
  },
];

export function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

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

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="relative py-24 lg:py-32 bg-champagne/10 overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-0 w-96 h-96 bg-champagne/20 rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-champagne/20 rounded-full translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative">
        {/* Header */}
        <div className="text-center mb-16">
          <span
            className={`inline-block text-champagne text-sm font-semibold tracking-wider uppercase mb-4 transition-all duration-600 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Consumer Opinion
          </span>
          <h2
            className={`font-display text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal transition-all duration-600 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            What Our <span className="text-champagne">Customers Say</span>
          </h2>
        </div>

        {/* Featured Testimonial */}
        <div
          className={`max-w-4xl mx-auto mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
        >
          <div className="relative bg-white rounded-3xl p-8 md:p-12 shadow-luxury border border-cream">
            {/* Quote Icon */}
            <div className="absolute -top-6 left-8 w-14 h-14 bg-champagne rounded-2xl flex items-center justify-center shadow-champagne">
              <Quote className="w-7 h-7 text-white" />
            </div>

            <div className="grid md:grid-cols-[200px_1fr] gap-8 items-center pt-4">
              {/* Image */}
              <div className="text-center">
                <div className="relative w-32 h-32 md:w-40 md:h-40 mx-auto mb-4">
                  <Image
                    src={testimonials[activeIndex].image}
                    alt={testimonials[activeIndex].name}
                    fill
                    quality={70}
                    className="rounded-full object-cover border-4 border-champagne/20"
                    sizes="(max-width: 768px) 128px, 160px"
                  />
                </div>
                <h4 className="font-display font-semibold text-charcoal text-lg">
                  {testimonials[activeIndex].name}
                </h4>
                <p className="text-warmgray text-sm">{testimonials[activeIndex].role}</p>
                
                {/* Rating */}
                <div className="flex justify-center gap-1 mt-3">
                  {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-champagne text-champagne" />
                  ))}
                </div>
              </div>

              {/* Quote */}
              <div>
                <p className="text-warmgray text-lg md:text-xl leading-relaxed italic">
                  "{testimonials[activeIndex].quote}"
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonial Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <button
              key={testimonial.name}
              onClick={() => setActiveIndex(index)}
              className={`text-left p-6 rounded-2xl transition-all duration-500 ${
                activeIndex === index
                  ? 'bg-white shadow-luxury border-2 border-champagne scale-105'
                  : 'bg-white/60 hover:bg-white border-2 border-transparent'
              } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${400 + index * 100}ms` }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="relative w-14 h-14 flex-shrink-0">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    loading="lazy"
                    quality={70}
                    className="rounded-full object-cover"
                    sizes="56px"
                  />
                </div>
                <div>
                  <h4 className="font-semibold text-charcoal">
                    {testimonial.name}
                  </h4>
                  <p className="text-warmgray text-sm">{testimonial.role}</p>
                </div>
              </div>
              <p className="text-warmgray/80 text-sm line-clamp-3">
                "{testimonial.quote}"
              </p>
            </button>
          ))}
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                activeIndex === index ? 'bg-champagne w-8' : 'bg-champagne/30 hover:bg-champagne/50'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
