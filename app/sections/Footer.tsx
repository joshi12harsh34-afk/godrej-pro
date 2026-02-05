'use client';

import Image from 'next/image';
import { MapPin, Phone, ExternalLink } from 'lucide-react';

const quickLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Floor Plans', href: '#floor-plans' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Amenities', href: '#amenities' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
];

const legalLinks = [
  { label: 'Privacy Policy', href: '#' },
  { label: 'Terms of Service', href: '#' },
  { label: 'Cookie Policy', href: '#' },
];

export function Footer() {
  const scrollToSection = (href: string) => {
    if (href.startsWith('#')) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="relative bg-charcoal">
      {/* Main Footer */}
      <div className="container mx-auto px-6 lg:px-12 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="relative w-auto h-20 sm:h-24">
                <Image
                  src="/images/godrej_arden_logo-removebg-preview.png"
                  alt="GODREJ ARDEN Logo"
                  width={320}
                  height={120}
                  className="h-full w-auto object-contain"
                  style={{
                    color: 'transparent',
                    filter: 'invert(1)',
                    width: 200,
                    height: 161,
                    marginTop: -57,
                  }}
                  quality={80}
                  loading="lazy"
                />
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Experience unparalleled luxury living at Sigma III, Greater Noida.
              Premium 2, 3 & 4 BHK apartments with world-class amenities.
            </p>

            {/* RERA Info */}
            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <span className="text-champagne text-xs font-semibold uppercase tracking-wider">RERA Registered</span>
              <p className="text-white font-mono text-sm mt-1">UPRERAPRJ110163/08/2025</p>
              <a
                href="https://up-rera.in"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/50 text-xs hover:text-champagne transition-colors flex items-center gap-1 mt-2"
              >
                Verify on UP-RERA
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-white mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    suppressHydrationWarning
                    onClick={() => scrollToSection(link.href)}
                    className="text-white/60 hover:text-champagne transition-colors text-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display font-semibold text-white mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-champagne flex-shrink-0 mt-0.5" />
                <span className="text-white/60 text-sm">
                  Sigma III, Greater Noida,<br />
                  Uttar Pradesh 201310
                </span>
              </li>
              <li>
                <a
                  href="tel:++91 88009 82328"
                  className="flex items-center gap-3 text-white/60 hover:text-champagne transition-colors text-sm"
                >
                  <Phone className="w-5 h-5 text-champagne flex-shrink-0" />
                  +91 88009 82328
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-display font-semibold text-white mb-6">Legal</h4>
            <ul className="space-y-3">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-champagne transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Disclaimer Section */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-6 lg:px-12 py-8">
          <div className="bg-white/5 rounded-xl p-6 border border-white/10">
            <h5 className="text-champagne text-sm font-semibold mb-3">Disclaimer</h5>
            <p className="text-white/50 text-xs leading-relaxed">
              This is not an offer, invitation to offer, or advertisement. The information provided herein
              is for general guidance only and does not constitute any legal or professional advice.
              Prices and inventory are subject to change without prior notice. All images shown are
              artistic impressions and may differ from the actual construction. Possession is subject to
              statutory approvals from relevant authorities. Carpet area is calculated as per RERA guidelines.
              GST, IFMS, Lease Rent, AMC & other charges are extra as applicable. Please verify all details
              with our sales team before making any decision.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-6 lg:px-12 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/40 text-sm text-center md:text-left">
              ©{" "}
              <span suppressHydrationWarning>{new Date().getFullYear()}</span> Sigma III GODREJ ARDEN. All
              Rights Reserved.
            </p>
            <p className="text-white/40 text-xs">
              Designed with excellence for discerning homeowners
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
