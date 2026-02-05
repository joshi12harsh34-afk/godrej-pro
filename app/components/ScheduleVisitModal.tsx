'use client';

import { useState } from 'react';
import { CalendarClock, CheckCircle, X } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';

interface ScheduleVisitModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ScheduleVisitModal({ open, onOpenChange }: ScheduleVisitModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formErrors, setFormErrors] = useState<{
    name?: string;
    phone?: string;
    interestedIn?: string;
    visitDate?: string;
    visitTime?: string;
  }>({});
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    interestedIn: '',
    visitDate: '',
    visitTime: '',
  });

  const validateForm = () => {
    const errors: {
      name?: string;
      phone?: string;
      interestedIn?: string;
      visitDate?: string;
      visitTime?: string;
    } = {};

    // Validate name
    if (!formData.name.trim()) {
      errors.name = 'Full name is required';
    } else if (formData.name.trim().length < 2) {
      errors.name = 'Name must be at least 2 characters';
    } else if (formData.name.trim().length > 255) {
      errors.name = 'Name must be less than 255 characters';
    }

    // Validate phone
    if (!formData.phone.trim()) {
      errors.phone = 'Phone number is required';
    } else {
      const phoneRegex = /^[\d\s\+\-\(\)]{10,}$/;
      const digitsOnly = formData.phone.replace(/\D/g, '');
      if (digitsOnly.length < 10) {
        errors.phone = 'Phone number must contain at least 10 digits';
      } else if (digitsOnly.length > 15) {
        errors.phone = 'Phone number is too long';
      } else if (!phoneRegex.test(formData.phone)) {
        errors.phone = 'Please enter a valid phone number';
      }
    }

    // Validate Interested In
    const validOptions = ['2bhk', '3bhk', '3bhk-3t', '3bhk-study', '3bhk-sr', '4bhk'];
    if (!formData.interestedIn) {
      errors.interestedIn = 'Please select an option';
    } else if (!validOptions.includes(formData.interestedIn)) {
      errors.interestedIn = 'Please select a valid option';
    }

    // Validate Preferred Visit Date
    if (!formData.visitDate) {
      errors.visitDate = 'Preferred visit date is required';
    } else {
      const date = new Date(formData.visitDate);
      if (Number.isNaN(date.getTime())) {
        errors.visitDate = 'Please enter a valid date';
      }
    }

    // Validate Preferred Visit Time
    if (!formData.visitTime.trim()) {
      errors.visitTime = 'Preferred visit time is required';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error('Please fix the errors in the form');
      return;
    }

    setIsSubmitting(true);
    setFormErrors({});

    try {
      const response = await fetch('/api/visits', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 409 && data.duplicate) {
          toast.error(data.message || 'This visit has already been scheduled with these details.');
          return;
        }
        throw new Error(data.error || 'Failed to schedule visit');
      }

      setIsSubmitted(true);
      toast.success('Visit scheduled successfully! Our team will contact you shortly.');

      // Reset form after 3 seconds and close modal
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
          name: '',
          phone: '',
          interestedIn: '',
          visitDate: '',
          visitTime: '',
        });
        setFormErrors({});
        onOpenChange(false);
      }, 3000);
    } catch (error: any) {
      console.error('Submission error:', error);
      toast.error(error.message || 'Something went wrong. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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

  const handleInterestedInChange = (value: string) => {
    setFormData((prev) => ({ ...prev, interestedIn: value }));
    if (formErrors.interestedIn) {
      setFormErrors((prev) => ({
        ...prev,
        interestedIn: undefined,
      }));
    }
  };

  const handleClose = () => {
    if (!isSubmitting) {
      onOpenChange(false);
      // Reset form when closing
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
          name: '',
          phone: '',
          interestedIn: '',
          visitDate: '',
          visitTime: '',
        });
        setFormErrors({});
      }, 300);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-white">
        <DialogHeader className="bg-champagne text-white -m-6 mb-6 px-6 py-4 rounded-t-lg">
          <DialogTitle className="text-2xl font-bold">Schedule Site Visit</DialogTitle>
          <DialogDescription className="text-white/90">
            Book your preferred date and time
          </DialogDescription>
        </DialogHeader>

        {isSubmitted ? (
          <div className="text-center py-12">
            <div className="w-20 h-20 bg-champagne/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-champagne" />
            </div>
            <h4 className="font-display text-2xl font-semibold text-charcoal mb-2">
              Thank You!
            </h4>
            <p className="text-warmgray">
              Our team will contact you shortly to confirm your visit.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="modal-name" className="text-charcoal text-xs font-semibold uppercase tracking-wider mb-2 block">
                  Full Name *
                </Label>
                <Input
                  id="modal-name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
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
                <Label htmlFor="modal-phone" className="text-charcoal text-xs font-semibold uppercase tracking-wider mb-2 block">
                  Phone Number *
                </Label>
                <Input
                  id="modal-phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter 10 digit mobile number"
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
                <Label
                  htmlFor="modal-interestedIn"
                  className="text-charcoal text-xs font-semibold uppercase tracking-wider mb-2 block"
                >
                  Interested In *
                </Label>
                <Select
                  value={formData.interestedIn}
                  onValueChange={handleInterestedInChange}
                >
                  <SelectTrigger
                    id="modal-interestedIn"
                    className={`bg-cream/50 border-cream h-12 focus:border-champagne focus:ring-champagne/20 rounded-xl w-full ${
                      formErrors.interestedIn
                        ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                        : ''
                    }`}
                  >
                    <SelectValue placeholder="Select configuration" />
                  </SelectTrigger>
                  <SelectContent className="bg-white border-cream">
                    <SelectItem value="2bhk">2 BHK + Study</SelectItem>
                    <SelectItem value="3bhk">3 BHK - 1450–1600 sq.ft</SelectItem>
                    <SelectItem value="3bhk-3t">3 BHK + 3T - 1800–1850 sq.ft</SelectItem>
                    <SelectItem value="3bhk-study">3 BHK + Study - 1900–2000 sq.ft</SelectItem>
                    <SelectItem value="3bhk-sr">3 BHK + SR - 2100–2200 sq.ft</SelectItem>
                    <SelectItem value="4bhk">4 BHK - 2300–2500 sq.ft</SelectItem>
                  </SelectContent>
                </Select>
                {formErrors.interestedIn && (
                  <p className="text-red-500 text-xs mt-1">{formErrors.interestedIn}</p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label
                    htmlFor="modal-visitDate"
                    className="text-charcoal text-xs font-semibold uppercase tracking-wider mb-2 block"
                  >
                    Preferred Visit Date *
                  </Label>
                  <Input
                    id="modal-visitDate"
                    name="visitDate"
                    type="date"
                    value={formData.visitDate}
                    onChange={handleChange}
                    required
                    className={`bg-cream/50 border-cream h-12 focus:border-champagne focus:ring-champagne/20 rounded-xl w-full ${
                      formErrors.visitDate
                        ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                        : ''
                    }`}
                  />
                  {formErrors.visitDate && (
                    <p className="text-red-500 text-xs mt-1">{formErrors.visitDate}</p>
                  )}
                </div>

                <div>
                  <Label
                    htmlFor="modal-visitTime"
                    className="text-charcoal text-xs font-semibold uppercase tracking-wider mb-2 block"
                  >
                    Preferred Visit Time *
                  </Label>
                  <Input
                    id="modal-visitTime"
                    name="visitTime"
                    type="time"
                    value={formData.visitTime}
                    onChange={handleChange}
                    required
                    className={`bg-cream/50 border-cream h-12 focus:border-champagne focus:ring-champagne/20 rounded-xl w-full ${
                      formErrors.visitTime
                        ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                        : ''
                    }`}
                  />
                  {formErrors.visitTime && (
                    <p className="text-red-500 text-xs mt-1">{formErrors.visitTime}</p>
                  )}
                </div>
              </div>
            </div>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-champagne hover:bg-champagne-dark text-white font-bold py-6 rounded-xl transition-all hover:scale-[1.01] active:scale-95 disabled:opacity-70 shadow-lg shadow-champagne/20"
            >
              {isSubmitting ? (
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Processing...</span>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <span>Schedule Visit</span>
                  <CalendarClock className="w-4 h-4" />
                </div>
              )}
            </Button>

            <p className="text-warmgray/60 text-xs text-center">
              By submitting, you agree to our terms and conditions.
            </p>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}

