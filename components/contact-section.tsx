'use client';

import { useState, useRef, useEffect } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { contactInfo } from '@/data/contact';
import { FaInstagram, FaFacebookF, FaTwitter } from "react-icons/fa";

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  destination: string;
  message: string;
}

export function ContactSection() {
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    destination: '',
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
    setFormData((prev) => ({ ...prev, [name]: value }));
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
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          message: formData.message.trim(),
        }),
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
          destination: '',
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

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="py-20 px-4 md:px-6 lg:px-8 bg-gradient-to-b from-background to-primary/10"
    >
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Start Your Journey Today
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get in touch with our travel experts and let&apos;s plan your perfect adventure
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* Contact Info */}
          <div className={`transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <div className="space-y-8">

              <div className="flex gap-4 p-6 bg-card rounded-xl border border-border hover:border-accent transition group">
                <Mail className="text-accent" />
                <div>
                  <h3 className="font-semibold">Email</h3>
                  <p>{contactInfo.email}</p>
                </div>
              </div>

              <div className="flex gap-4 p-6 bg-card rounded-xl border border-border hover:border-accent transition group">
                <Phone className="text-accent" />
                <div>
                  <h3 className="font-semibold">Phone</h3>
                  <p>{contactInfo.phone}</p>
                </div>
              </div>

              <div className="flex gap-4 p-6 bg-card rounded-xl border border-border hover:border-accent transition group">
                <MapPin className="text-accent" />
                <div>
                  <h3 className="font-semibold">Address</h3>
                  <p>{contactInfo.address}</p>
                </div>
              </div>

              <a
                href="https://wa.me/917830351035"
                target="_blank"
                className="block text-center bg-green-500 text-white py-3 rounded-lg font-semibold hover:bg-green-600 transition"
              >
                Chat on WhatsApp
              </a>

              <div className="pt-4 flex gap-4">
                <FaInstagram className="text-xl cursor-pointer hover:scale-110 transition" />
                <FaFacebookF className="text-xl cursor-pointer hover:scale-110 transition" />
                <FaTwitter className="text-xl cursor-pointer hover:scale-110 transition" />
              </div>
            </div>
          </div>

          {/* Form — polished UI */}
          <form
            onSubmit={handleSubmit}
            className="bg-card rounded-xl border border-border p-8 space-y-6 relative"
          >
            {/* Overlay Loader */}
            {isSubmitting && (
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center rounded-xl z-10">
                <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
              </div>
            )}

            {/* Name Row */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="firstName" className="block text-sm font-semibold text-foreground mb-2">
                  First Name
                </label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:border-accent focus:outline-none transition-colors"
                  placeholder="John"
                />
              </div>
              <div>
                <label htmlFor="lastName" className="block text-sm font-semibold text-foreground mb-2">
                  Last Name
                </label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:border-accent focus:outline-none transition-colors"
                  placeholder="Doe"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-foreground mb-2">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:border-accent focus:outline-none transition-colors"
                placeholder="john@example.com"
              />
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="phone" className="block text-sm font-semibold text-foreground mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:border-accent focus:outline-none transition-colors"
                placeholder="+91 9876543210"
              />
            </div>

            {/* Destination */}
            <div>
              <label htmlFor="destination" className="block text-sm font-semibold text-foreground mb-2">
                Interested Destination
              </label>
              <select
                id="destination"
                name="destination"
                value={formData.destination}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:border-accent focus:outline-none transition-colors"
              >
                <option value="">Select a destination</option>
                <optgroup label="Domestic">
                  <option value="Himachal Pradesh">Himachal Pradesh</option>
                  <option value="Kashmir">Kashmir</option>
                  <option value="Uttarakhand">Uttarakhand</option>
                  <option value="Rajasthan">Rajasthan</option>
                  <option value="Munnar">Munnar</option>
                  <option value="Andaman & Nicobar">Andaman &amp; Nicobar</option>
                  <option value="Northeast India">Northeast India</option>
                </optgroup>
                <optgroup label="International">
                  <option value="Bali">Bali</option>
                  <option value="Thailand">Thailand</option>
                  <option value="Vietnam">Vietnam</option>
                  <option value="Malaysia">Malaysia</option>
                  <option value="Singapore">Singapore</option>
                </optgroup>
              </select>
            </div>

            {/* Message */}
            <div>
              <label htmlFor="message" className="block text-sm font-semibold text-foreground mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={4}
                className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:border-accent focus:outline-none transition-colors resize-none"
                placeholder="Tell us about your dream trip..."
              />
            </div>

            {/* Status Messages */}
            {submitStatus === 'success' && (
              <div className="p-4 bg-green-500/20 border border-green-500/50 rounded-lg">
                <p className="text-green-700 dark:text-green-300 font-semibold">
                  Thank you! We&apos;ll be in touch soon.
                </p>
              </div>
            )}
            {submitStatus === 'error' && (
              <div className="p-4 bg-destructive/20 border border-destructive/50 rounded-lg">
                <p className="text-destructive font-semibold">
                  Something went wrong. Please try again.
                </p>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting || submitStatus === 'success'}
              className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-accent text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send size={18} />
                  Send Message
                </>
              )}
            </button>
          </form>

        </div>
      </div>
    </section>
  );
}