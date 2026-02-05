'use client';

import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';

interface NavbarProps {
  scrollY: number;
}

const navItems = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Floor Plans', href: '#floor-plans' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Amenities', href: '#amenities' },
  { label: 'Location', href: '#location' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ scrollY }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const isScrolled = scrollY > 50;
  const [isScrolling, setIsScrolling] = useState(false);

  // Handle browser back/forward buttons - MUST be first to prevent conflicts
  useEffect(() => {
    const scrollToHash = (hash: string, skipHistory = false) => {
      if (activeSection === hash) return;
      
      setActiveSection(hash);
      setIsScrolling(true);
      
      setTimeout(() => {
        const element = document.getElementById(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
          setTimeout(() => setIsScrolling(false), 1000);
        } else {
          setIsScrolling(false);
        }
      }, 50);
    };

    const handlePopState = (e: PopStateEvent) => {
      // Read hash from URL after browser navigation
      const hash = window.location.hash.replace('#', '') || 'hero';
      scrollToHash(hash, true);
    };

    // Initial hash on load
    if (window.location.hash) {
      const hash = window.location.hash.replace('#', '') || 'hero';
      setActiveSection(hash);
    }

    window.addEventListener('popstate', handlePopState);
    
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, [activeSection]);

  // Update URL and active section on scroll
  useEffect(() => {
    if (isScrolling) return; // Don't update URL while programmatically scrolling
    
    let scrollTimeout: NodeJS.Timeout;
    
    const handleScroll = () => {
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        const sections = navItems.map(item => item.href.replace('#', ''));
        const scrollPosition = window.scrollY + 150;

        for (let i = sections.length - 1; i >= 0; i--) {
          const section = document.getElementById(sections[i]);
          if (section && section.offsetTop <= scrollPosition) {
            const newSection = sections[i];
            if (activeSection !== newSection) {
              setActiveSection(newSection);
              // Use pushState to add to browser history for back/forward
              window.history.pushState({ section: newSection }, '', `#${newSection}`);
            }
            break;
          }
        }
      }, 150); // Debounce to prevent too many history entries
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(scrollTimeout);
    };
  }, [activeSection, isScrolling]);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      const sectionId = href.replace('#', '');
      setIsScrolling(true);
      setActiveSection(sectionId);
      element.scrollIntoView({ behavior: 'smooth' });
      window.history.pushState({ section: sectionId }, '', href);
      setTimeout(() => setIsScrolling(false), 1000);
    }
    setIsOpen(false);
  };

  return (
    <>
      {/* Top Navigation Bar */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled 
            ? 'bg-ivory/95 backdrop-blur-xl shadow-soft' 
            : 'bg-transparent'
        }`}
      >
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <button 
              suppressHydrationWarning
              onClick={() => scrollToSection('#hero')}
              className="flex items-center gap-3 group"
            >
              <div className="relative w-auto h-24 sm:h-28 md:h-32 group-hover:scale-110 transition-transform">
                <Image
                  src="/images/godrej_arden_logo-removebg-preview.png"
                  alt="GODREJ ARDEN Logo"
                  width={360}
                  height={144}
                  className="h-full w-auto object-contain"
                  style={{ filter: isScrolled ? 'none' : 'invert(1)'}}
                  priority
                  quality={80}
                  fetchPriority="high"
                />
              </div>
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => {
                const isActive = activeSection === item.href.replace('#', '');
                return (
                  <button
                    key={item.href}
                    suppressHydrationWarning
                    onClick={() => scrollToSection(item.href)}
                    className={`relative px-4 py-2 text-sm font-medium transition-all rounded-lg ${
                      isActive 
                        ? isScrolled 
                          ? 'text-champagne bg-champagne/10' 
                          : 'text-white bg-white/10'
                        : isScrolled 
                          ? 'text-warmgray hover:text-charcoal hover:bg-cream' 
                          : 'text-white/80 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-champagne rounded-full" />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-3">
              <a
                href="tel:++91 88009 82328"
                className={`hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-sm transition-all ${
                  isScrolled 
                    ? 'bg-champagne text-white hover:bg-champagne-dark' 
                    : 'bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm'
                }`}
              >
                <Phone className="w-4 h-4" />
                <span>Call Now</span>
              </a>
              
              {/* Mobile Menu Button */}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(!isOpen)}
                className={`lg:hidden ${isScrolled ? 'text-charcoal hover:bg-cream' : 'text-white hover:bg-white/10'}`}
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden bg-ivory/98 backdrop-blur-xl border-t border-cream">
            <nav className="container mx-auto px-6 py-4">
              <div className="space-y-1">
                {navItems.map((item) => {
                  const isActive = activeSection === item.href.replace('#', '');
                  return (
                    <button
                      key={item.href}
                      suppressHydrationWarning
                      onClick={() => scrollToSection(item.href)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-left ${
                        isActive
                          ? 'bg-champagne/10 text-champagne'
                          : 'text-warmgray hover:text-charcoal hover:bg-cream'
                      }`}
                    >
                      <span className="font-medium">{item.label}</span>
                    </button>
                  );
                })}
                <a
                  href="tel:++91 88009 82328"
                  className="flex sm:hidden items-center gap-3 px-4 py-3 mt-4 bg-champagne text-white rounded-xl"
                >
                  <Phone className="w-5 h-5" />
                  <span className="font-medium">Call Now</span>
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
