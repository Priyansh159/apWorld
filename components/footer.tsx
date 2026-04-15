'use client';

import { contactInfo } from '@/data/contact';
import { Heart } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-primary/20 to-foreground/5 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8 md:py-16">
        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-12 mb-6 md:mb-12">
          {/* Company Info */}
          <div className="col-span-2 md:col-span-1 lg:col-span-1">
            <h3 className="text-xl md:text-2xl font-bold text-foreground mb-2 md:mb-4">
              AP World <span className="text-accent">Tourism</span>
            </h3>
            <p className="text-muted-foreground text-xs md:text-sm leading-relaxed">
              Crafting unforgettable travel experiences across the world&apos;s most beautiful destinations.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-foreground font-semibold mb-3 md:mb-6 text-sm md:text-base">Destinations</h4>
            <ul className="space-y-1.5 md:space-y-3 text-xs md:text-sm">
              {['Himachal Pradesh', 'Kashmir', 'Rajasthan', 'Bali', 'Thailand'].map((dest) => (
                <li key={dest}>
                  <a
                    href="#domestic"
                    className="text-muted-foreground hover:text-accent transition-colors"
                  >
                    {dest}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-foreground font-semibold mb-3 md:mb-6 text-sm md:text-base">Services</h4>
            <ul className="space-y-1.5 md:space-y-3 text-xs md:text-sm">
              {['Custom Tours', 'Hotel Packages', 'Travel Insurance', 'Group Tours', 'Adventure Sports'].map(
                (service) => (
                  <li key={service}>
                    <a
                      href="#contact"
                      className="text-muted-foreground hover:text-accent transition-colors"
                    >
                      {service}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 md:col-span-1 lg:col-span-1">
            <h4 className="text-foreground font-semibold mb-3 md:mb-6 text-sm md:text-base">Contact Info</h4>
            <ul className="space-y-1.5 md:space-y-3 text-xs md:text-sm">
              <li className="text-muted-foreground">
                Email:{' '}
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="text-accent hover:underline"
                >
                  {contactInfo.email}
                </a>
              </li>
              <li className="text-muted-foreground">
                Phone:{' '}
                <a
                  href={`tel:${contactInfo.phone}`}
                  className="text-accent hover:underline"
                >
                  {contactInfo.phone}
                </a>
              </li>
              <li className="text-muted-foreground">WhatsApp: {contactInfo.whatsapp}</li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-border my-6 md:my-12" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-3 md:gap-6">
          {/* Copyright */}
          <p className="text-muted-foreground text-xs md:text-sm">
            {`© ${currentYear} AP World Tourism. All rights reserved.`}
          </p>

          {/* Made with love */}
          <div className="flex items-center gap-2 text-xs md:text-sm text-muted-foreground">
            <span>Made with</span>
            <Heart size={16} className="text-accent fill-accent" />
            <span>for travel lovers worldwide</span>
          </div>

          {/* Links */}
          <div className="flex gap-4 md:gap-6 text-xs md:text-sm">
            <a href="#" className="text-muted-foreground hover:text-accent transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-muted-foreground hover:text-accent transition-colors">
              Terms & Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
