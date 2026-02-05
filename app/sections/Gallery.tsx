'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { X, ZoomIn } from 'lucide-react';
import { Dialog, DialogContent } from '@/components/ui/dialog';

const galleryImages = [
  { src: '/images/gallery-1.jpg', alt: 'Luxury Living Room', category: 'Interior' },
  { src: '/images/gallery-2.jpg', alt: 'Modern Kitchen', category: 'Interior' },
  { src: '/images/gallery-3.jpg', alt: 'Master Bedroom', category: 'Interior' },
  { src: '/images/gallery-4.jpg', alt: 'Luxury Bathroom', category: 'Interior' },
  { src: '/images/gallery-5.jpg', alt: 'Balcony View', category: 'Exterior' },
  { src: '/images/gallery-6.jpg', alt: 'Swimming Pool', category: 'Amenities' },
  { src: '/images/gallery-7.jpg', alt: 'Clubhouse', category: 'Amenities' },
  { src: '/images/gallery-8.jpg', alt: 'Aerial View', category: 'Exterior' },
];

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [filter, setFilter] = useState<string>('All');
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

  const categories = ['All', 'Interior', 'Exterior', 'Amenities'];
  
  const filteredImages = filter === 'All' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === filter);

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="relative py-24 lg:py-32 bg-cream"
    >
      <div className="container mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-14">
          <span
            className={`inline-block text-champagne text-sm font-semibold tracking-wider uppercase mb-4 transition-all duration-600 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Photo Gallery
          </span>
          <h2
            className={`font-display text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal mb-4 transition-all duration-600 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Explore Our <span className="text-champagne">Spaces</span>
          </h2>
          <p
            className={`text-warmgray max-w-2xl mx-auto transition-all duration-600 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Take a virtual tour through our meticulously designed interiors and world-class amenities
          </p>
        </div>

        {/* Filter Buttons */}
        <div
          className={`flex flex-wrap justify-center gap-3 mb-12 transition-all duration-600 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          {categories.map((category) => (
            <button
              key={category}
              suppressHydrationWarning
              onClick={() => setFilter(category)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
                filter === category
                  ? 'bg-champagne text-white shadow-champagne'
                  : 'bg-white text-warmgray hover:text-charcoal hover:bg-cream border border-cream'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredImages.map((image, index) => (
            <div
              key={image.src}
              className={`group relative overflow-hidden rounded-2xl cursor-pointer transition-all duration-500 hover:shadow-luxury ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              } ${index === 0 || index === 5 ? 'md:col-span-2 md:row-span-2' : ''}`}
              style={{ transitionDelay: `${400 + index * 100}ms` }}
              onClick={() => setSelectedImage(image.src)}
            >
              <div className={`relative ${index === 0 || index === 5 ? 'h-64 md:h-[500px]' : 'h-48 md:h-56'} overflow-hidden rounded-2xl`}>
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  loading={index < 4 ? 'eager' : 'lazy'}
                  quality={75}
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  fetchPriority={index < 4 ? 'high' : 'auto'}
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/40 transition-all duration-500 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-luxury">
                      <ZoomIn className="w-6 h-6 text-champagne" />
                    </div>
                  </div>
                </div>
                {/* Category Label */}
                <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="px-3 py-1.5 bg-white/95 text-charcoal text-xs font-medium rounded-full shadow-soft">
                    {image.category}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-6xl w-full p-0 bg-transparent border-0">
          <button
            suppressHydrationWarning
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 z-50 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-charcoal hover:bg-white transition-colors shadow-luxury"
          >
            <X className="w-6 h-6" />
          </button>
          {selectedImage && (
            <div className="relative w-full h-[85vh]">
              <Image
                src={selectedImage}
                alt="Gallery"
                fill
                quality={90}
                className="object-contain rounded-2xl shadow-2xl"
                sizes="90vw"
              />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
