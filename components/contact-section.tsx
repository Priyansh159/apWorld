'use client';

import { useState, useRef, useEffect } from 'react';
import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react';
import { contactInfo } from '@/data/contact';
import { FaInstagram, FaFacebookF, FaTwitter, FaYoutube } from "react-icons/fa";
import { locations, Country } from '@/data/locations';

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  country: string;
  state: string;
  message: string;
}

export function ContactSection() {
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    country: '',
    state: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setIsVisible(true),
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    if (name === 'country') {
      setFormData((prev) => ({ ...prev, country: value, state: '' })); // Reset state when country changes
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const validateForm = () => {
    if (!formData.email.includes('@')) {
      alert("Invalid email address");
      return false;
    }
    if (formData.phone.length < 10) {
      alert("Invalid phone number");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const payload = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        destination: `${formData.country} - ${formData.state}`,
        message: formData.message.trim(),
      };

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok) {
        setSubmitStatus('success');

        // 🔥 Open WhatsApp
        if (data.whatsappUrl) {
          window.open(data.whatsappUrl, '_blank');
        }

        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          country: '',
          state: '',
          message: '',
        });

        setTimeout(() => setSubmitStatus('idle'), 5000);
      } else {
        console.error(data.error);
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error('Contact form error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const availableStates = formData.country ? locations[formData.country as Country] : [];

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="py-12 md:py-24 px-4 md:px-6 lg:px-8 bg-background relative overflow-hidden"
    >
      {/* Decorative Elements */}
      <div className="absolute top-1/4 left-0 w-72 h-72 bg-accent/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className={`text-center mb-8 md:mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
          <div className="inline-block px-4 py-1.5 rounded-full border border-border bg-card mb-4 text-sm font-semibold tracking-widest text-primary uppercase">
            Let's Connect
          </div>
          <h2 className="text-3xl md:text-5xl font-black mb-3 md:mb-4 text-foreground tracking-tight">
            Start Your <span className="text-gradient">Journey Today</span>
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto font-light">
            Get in touch with our elite travel experts and let&apos;s map out your perfect curated adventure.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-8">
          {/* Contact Info */}
          <div className={`lg:col-span-2 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}>
            <div className="space-y-6">
              <div className="flex gap-5 p-6 glass-card rounded-2xl group">
                <div className="bg-primary/10 p-4 rounded-full text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-1">Email Details</h3>
                  <p className="text-muted-foreground text-sm">{contactInfo.email}</p>
                </div>
              </div>

              <div className="flex gap-5 p-6 glass-card rounded-2xl group">
                <div className="bg-primary/10 p-4 rounded-full text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-1">Phone Number</h3>
                  <p className="text-muted-foreground text-sm">{contactInfo.phone}</p>
                </div>
              </div>

              <div className="flex gap-5 p-6 glass-card rounded-2xl group">
                <div className="bg-primary/10 p-4 rounded-full text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-1">Office Location</h3>
                  <p className="text-muted-foreground text-sm">{contactInfo.address}</p>
                </div>
              </div>

              <a
                href="https://wa.me/917830351035"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 bg-[#25D366] text-white p-4 rounded-full font-bold uppercase tracking-wider hover:bg-[#1ebd5a] hover:shadow-lg hover:shadow-[#25D366]/40 transition-all duration-300 transform hover:-translate-y-1"
              >
                <MessageCircle size={20} />
                Chat on WhatsApp
              </a>

              <div className="pt-6 flex justify-center gap-6">
                <a target="_blank"
                  href={contactInfo.social.instagram} className="bg-card w-12 h-12 rounded-full flex items-center justify-center text-muted-foreground hover:text-accent hover:border-accent border border-border transition-all duration-300 hover:scale-110 shadow-sm">
                  <FaInstagram size={20} />
                </a>
                <a href={contactInfo.social.facebook} className="bg-card w-12 h-12 rounded-full flex items-center justify-center text-muted-foreground hover:text-accent hover:border-accent border border-border transition-all duration-300 hover:scale-110 shadow-sm">
                  <FaFacebookF size={20} />
                </a>
                <a href={contactInfo.social.twitter} className="bg-card w-12 h-12 rounded-full flex items-center justify-center text-muted-foreground hover:text-accent hover:border-accent border border-border transition-all duration-300 hover:scale-110 shadow-sm">
                  <FaYoutube size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className={`lg:col-span-3 glass-card rounded-3xl p-5 md:p-8 lg:p-10 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
              } transition-all duration-1000 delay-500 relative`}
          >
            {isSubmitting && (
              <div className="absolute inset-0 bg-background/50 backdrop-blur-sm flex items-center justify-center rounded-3xl z-10 transition-all">
                <div className="w-10 h-10 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
              </div>
            )}

            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className="block text-xs font-bold text-foreground mb-2 uppercase tracking-wide">
                    First Name
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    className="w-full px-5 py-3.5 bg-background border border-border rounded-xl focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all placeholder:text-muted-foreground/50 text-sm"
                    placeholder="Enter first name"
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-xs font-bold text-foreground mb-2 uppercase tracking-wide">
                    Last Name
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    className="w-full px-5 py-3.5 bg-background border border-border rounded-xl focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all placeholder:text-muted-foreground/50 text-sm"
                    placeholder="Enter last name"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="block text-xs font-bold text-foreground mb-2 uppercase tracking-wide">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-5 py-3.5 bg-background border border-border rounded-xl focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all placeholder:text-muted-foreground/50 text-sm"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-xs font-bold text-foreground mb-2 uppercase tracking-wide">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-5 py-3.5 bg-background border border-border rounded-xl focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all placeholder:text-muted-foreground/50 text-sm"
                    placeholder="+91 9876543210"
                  />
                </div>
              </div>

              {/* Dynamic Location Selectors */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="country" className="block text-xs font-bold text-foreground mb-2 uppercase tracking-wide">
                    Select Country
                  </label>
                  <select
                    id="country"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    required
                    className="w-full px-5 py-3.5 bg-background border border-border rounded-xl focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all text-sm appearance-none"
                  >
                    <option value="" disabled>Choose a Country</option>
                    {Object.keys(locations).map((country) => (
                      <option key={country} value={country}>{country}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="state" className="block text-xs font-bold text-foreground mb-2 uppercase tracking-wide">
                    Select State/Region
                  </label>
                  <select
                    id="state"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    required
                    disabled={!formData.country}
                    className="w-full px-5 py-3.5 bg-background border border-border rounded-xl focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all text-sm appearance-none disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <option value="" disabled>Choose a Region</option>
                    {availableStates.map((state) => (
                      <option key={state} value={state}>{state}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-bold text-foreground mb-2 uppercase tracking-wide">
                  Message Details
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-5 py-3.5 bg-background border border-border rounded-xl focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all resize-none text-sm placeholder:text-muted-foreground/50"
                  placeholder="Tell us about your dream trip, preferred dates, and any special requirements..."
                />
              </div>

              {/* Status Messages */}
              {submitStatus === 'success' && (
                <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-xl flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-bounce" />
                  <p className="text-green-600 dark:text-green-400 font-semibold text-sm">
                    Inquiry sent successfully! Redirecting to WhatsApp...
                  </p>
                </div>
              )}
              {submitStatus === 'error' && (
                <div className="p-4 bg-destructive/10 border border-destructive/30 rounded-xl flex items-center gap-3">
                  <div className="w-2 h-2 bg-destructive rounded-full animate-pulse" />
                  <p className="text-destructive font-semibold text-sm">
                    Something went wrong. Please try again.
                  </p>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting || submitStatus === 'success'}
                className="w-full px-8 py-4 bg-gradient-to-r from-primary to-accent text-white rounded-xl font-bold tracking-wider uppercase hover:shadow-[0_10px_30px_rgba(37,99,235,0.4)] transition-all duration-500 transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
              >
                {isSubmitting ? (
                  <>Processing...</>
                ) : (
                  <>
                    <Send size={18} />
                    Send Inquiry
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}