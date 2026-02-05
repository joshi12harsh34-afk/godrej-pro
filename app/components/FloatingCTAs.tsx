'use client';

import { Phone, MessageCircle } from 'lucide-react';

export function FloatingCTAs() {
  return (
    <>
      {/* Call Now Button */}
      <a
        href="tel:+91 88009 82328"
        className="fixed bottom-6 left-6 z-50 flex items-center gap-2 px-5 py-3.5 bg-champagne text-white rounded-full shadow-luxury hover:shadow-champagne hover:scale-105 transition-all duration-300 animate-pulse-soft"
      >
        <Phone className="w-5 h-5" />
        <span className="font-semibold text-sm hidden sm:inline">Call Now</span>
      </a>

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/+91 88009 82328?text=Hi,%20I'm%20interested%20in%20Sigma%20III%20Luxury%20Residences"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-5 py-3.5 bg-[#25D366] text-white rounded-full shadow-luxury hover:shadow-lg hover:scale-105 transition-all duration-300"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="font-semibold text-sm hidden sm:inline">WhatsApp</span>
      </a>
    </>
  );
}
