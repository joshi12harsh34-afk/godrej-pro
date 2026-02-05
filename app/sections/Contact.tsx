'use client';

import { useState, useEffect, useRef } from 'react';
import { MapPin, Phone, Clock, Send, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';

const contactInfo = [
  {
    icon: MapPin,
    label: 'Address',
    value: 'Sigma III, Greater Noida, UP 201310',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 88009 82328',
    href: 'tel:++91 88009 82328',
  },
  {
    icon: Clock,
    label: 'Working Hours',
    value: 'Mon - Sat: 9:00 AM - 7:00 PM',
  },
];

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formErrors, setFormErrors] = useState<{
    name?: string;
    phone?: string;
    unitType?: string;
  }>({});
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    unitType: '',
  });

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

  const validateForm = () => {
    const errors: { name?: string; phone?: string; unitType?: string } = {};

    // Validate name
    if (!formData.name.trim()) {
      errors.name = 'Full name is required';
    } else if (formData.name.trim().length < 2) {
      errors.name = 'Name must be at least 2 characters';
    }

    // Validate phone
    if (!formData.phone.trim()) {
      errors.phone = 'Phone number is required';
    } else {
      // Basic phone validation - allows numbers, spaces, +, -, and parentheses
      const phoneRegex = /^[\d\s\+\-\(\)]{10,}$/;
      const digitsOnly = formData.phone.replace(/\D/g, '');
      if (digitsOnly.length < 10) {
        errors.phone = 'Phone number must contain at least 10 digits';
      } else if (!phoneRegex.test(formData.phone)) {
        errors.phone = 'Please enter a valid phone number';
      }
    }

    // Validate unit type (optional but if provided, should be valid)
    if (formData.unitType && !['2bhk', '3bhk', '3bhk-study', '3bhk-sr', '4bhk'].includes(formData.unitType)) {
      errors.unitType = 'Please select a valid unit type';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form before submission
    if (!validateForm()) {
      toast.error('Please fix the errors in the form');
      return;
    }

    setIsSubmitting(true);
    setFormErrors({});

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        // Handle duplicate submission
        if (response.status === 409 && data.duplicate) {
          toast.error(data.message || 'This form has already been submitted with these details.');
          return;
        }
        throw new Error(data.error || 'Failed to submit enquiry');
      }

      setIsSubmitted(true);
      toast.success('Thank you for your interest! Our team will contact you shortly.');

      // Reset form after 3 seconds
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
          name: '',
          phone: '',
          unitType: '',
        });
        setFormErrors({});
      }, 3000);
    } catch (error: any) {
      console.error('Submission error:', error);
      toast.error(error.message || 'Something went wrong. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };


  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user starts typing
    if (formErrors[name as keyof typeof formErrors]) {
      setFormErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const handleUnitTypeChange = (value: string) => {
    setFormData((prev) => ({ ...prev, unitType: value }));
    // Clear error when user selects
    if (formErrors.unitType) {
      setFormErrors((prev) => ({
        ...prev,
        unitType: undefined,
      }));
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative py-24 lg:py-32 bg-cream"
    >
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left - Contact Info */}
          <div>
            <span
              className={`inline-block text-champagne text-sm font-semibold tracking-wider uppercase mb-4 transition-all duration-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
            >
              Get in Touch
            </span>

            <h2
              className={`font-display text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal leading-tight mb-6 transition-all duration-600 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
            >
              Schedule a <span className="text-champagne">Site Visit</span>
            </h2>

            <p
              className={`text-warmgray leading-relaxed mb-10 transition-all duration-600 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
            >
              Have questions about Sigma III GODREJ ARDEN? Our team is here to help.
              Fill out the form or contact us directly to schedule a site visit.
            </p>

            {/* Contact Details */}
            <div className="space-y-6">
              {contactInfo.map((item, index) => {
                const Icon = item.icon;

                const content = (
                  <div
                    className={`flex items-start gap-4 transition-all duration-500 group ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
                      }`}
                    style={{ transitionDelay: `${300 + index * 100}ms` }}
                  >
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors bg-champagne/10 text-champagne">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-warmgray text-sm mb-1">{item.label}</span>
                      <span className="font-medium transition-colors text-charcoal">
                        {item.value}
                      </span>
                    </div>
                  </div>
                );

                return item.href ? (
                  <a key={item.label} href={item.href} className="block transition-all">
                    {content}
                  </a>
                ) : (
                  <div key={item.label}>{content}</div>
                );
              })}
            </div>

          </div>

          {/* Right - Form */}
          <div
            className={`transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
              }`}
          >
            <div className="bg-white rounded-3xl p-8 lg:p-10 shadow-luxury border border-cream">
              <div className="mb-8">
                <h3 className="font-display text-2xl font-semibold text-charcoal mb-2">
                  Enquire Now
                </h3>
                <p className="text-warmgray text-sm">
                  Fill out the details below and our property experts will get back to you shortly.
                </p>
              </div>

              {isSubmitted ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-champagne/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-10 h-10 text-champagne" />
                  </div>
                  <h4 className="font-display text-2xl font-semibold text-charcoal mb-2">
                    Thank You!
                  </h4>
                  <p className="text-warmgray">
                    Our team will contact you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="name" className="text-charcoal text-xs font-semibold uppercase tracking-wider mb-2 block">
                        Full Name *
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        required
                        className={`bg-cream/50 border-cream h-12 focus:border-champagne focus:ring-champagne/20 rounded-xl w-full ${
                          formErrors.name ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : ''
                        }`}
                      />
                      {formErrors.name && (
                        <p className="text-red-500 text-xs mt-1">{formErrors.name}</p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="phone" className="text-charcoal text-xs font-semibold uppercase tracking-wider mb-2 block">
                        Phone Number *
                      </Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 88009 82328"
                        required
                        className={`bg-cream/50 border-cream h-12 focus:border-champagne focus:ring-champagne/20 rounded-xl w-full ${
                          formErrors.phone ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : ''
                        }`}
                      />
                      {formErrors.phone && (
                        <p className="text-red-500 text-xs mt-1">{formErrors.phone}</p>
                      )}
                    </div>

                    <div>
                      <Label htmlFor="unitType" className="text-charcoal text-xs font-semibold uppercase tracking-wider mb-2 block">
                        Unit Type Interested
                      </Label>
                      <Select
                        value={formData.unitType}
                        onValueChange={handleUnitTypeChange}
                      >
                        <SelectTrigger 
                          id="unitType"
                          className={`bg-cream/50 border-cream h-12 focus:border-champagne focus:ring-champagne/20 rounded-xl w-full ${
                            formErrors.unitType ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : ''
                          }`}
                        >
                          <SelectValue placeholder="Select unit type" />
                        </SelectTrigger>
                        <SelectContent className="bg-white border-cream">
                          <SelectItem value="2bhk">2 BHK + Study</SelectItem>
                          <SelectItem value="3bhk">3 BHK</SelectItem>
                          <SelectItem value="3bhk-study">3 BHK + Study</SelectItem>
                          <SelectItem value="3bhk-sr">3 BHK + SR</SelectItem>
                          <SelectItem value="4bhk">4 BHK</SelectItem>
                        </SelectContent>
                      </Select>
                      {formErrors.unitType && (
                        <p className="text-red-500 text-xs mt-1">{formErrors.unitType}</p>
                      )}
                    </div>
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-champagne hover:bg-champagne-dark text-white font-bold py-7 rounded-xl transition-all hover:scale-[1.01] active:scale-95 disabled:opacity-70 shadow-lg shadow-champagne/20"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center gap-3">
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Processing enquiry...</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <span>Submit Interest</span>
                        <Send className="w-4 h-4 ml-1" />
                      </div>
                    )}
                  </Button>
                </form>
              )}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
