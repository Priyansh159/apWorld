'use client';

import { useState, useEffect, useRef } from 'react';
import { destinations } from '@/data/destinations';
import { DestinationCard } from './destination-card';

export function DestinationsSection() {
  const [activeTab, setActiveTab] = useState<'domestic' | 'international'>('domestic');
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const domesticDestinations = destinations.filter((d) => d.category === 'domestic');
  const internationalDestinations = destinations.filter((d) => d.category === 'international');
  const activeDestinations = activeTab === 'domestic' ? domesticDestinations : internationalDestinations;

  return (
    <section ref={sectionRef} id="destinations" className="py-12 md:py-24 px-4 md:px-6 lg:px-8 premium-gradient-bg relative overflow-hidden">
      {/* Decorative Blur Orbs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -z-10 mix-blend-multiply" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl -z-10 mix-blend-multiply" />

      <div className="max-w-7xl mx-auto z-10">
        {/* Header */}
        <div className={`text-center mb-10 md:mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
          <div className="inline-block px-4 py-1.5 rounded-full border border-border bg-background/50 backdrop-blur-md mb-4 text-sm font-semibold tracking-widest text-primary uppercase">
            Curated Experiences
          </div>
          <h2 className="text-3xl md:text-5xl font-black mb-4 md:mb-6 text-foreground tracking-tight">
            Explore Our <span className="text-gradient">Destinations</span>
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto font-light leading-relaxed">
            From the majestic Himalayas to tropical paradises, discover the world&apos;s most enchanting locations curated just for you.
          </p>
        </div>

        {/* Tabs */}
        <div className={`flex justify-center gap-3 md:gap-6 mb-8 md:mb-16 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
          {(['domestic', 'international'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2.5 md:px-10 md:py-4 rounded-full font-bold text-xs md:text-sm tracking-wide uppercase transition-all duration-500 transform hover:-translate-y-1 ${activeTab === tab
                  ? 'bg-gradient-to-r from-primary to-accent text-white shadow-[0_10px_30px_rgba(37,99,235,0.4)]'
                  : 'glass text-foreground hover:bg-white/30 border border-border/50'
                }`}
            >
              {tab} Destinations
            </button>
          ))}
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 md:gap-8 lg:gap-10">
          {activeDestinations.map((destination, index) => {
            const total = activeDestinations.length;

            // Tablet: 2 columns logic
            let mdClass = 'md:col-span-1';
            if (total % 2 === 1 && index === total - 1) {
              mdClass = 'md:col-span-2';
            }

            // Desktop: 6 columns logic (Normal items span 2 = 3 items per row)
            let lgClass = 'lg:col-span-2';
            const rem3 = total % 3;
            if (rem3 === 1 && index === total - 1) {
              // 1 item left -> spans all 6 columns
              lgClass = 'lg:col-span-6';
            } else if (rem3 === 2 && index >= total - 2) {
              // 2 items left -> each spans 3 columns (half)
              lgClass = 'lg:col-span-3';
            }

            return (
              <div key={destination.id} className={`col-span-1 ${mdClass} ${lgClass}`}>
                <DestinationCard
                  destination={destination}
                  index={index}
                />
              </div>
            );
          })}
        </div>

        {/* Additional CTA */}
        <div className={`mt-12 md:mt-24 text-center transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
          <p className="text-base md:text-xl font-medium text-foreground mb-6 md:mb-8">
            Ready to start your adventure?
          </p>
          <a
            href="#contact"
            className="inline-block px-8 py-3.5 md:px-12 md:py-5 bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-full font-bold tracking-wider uppercase text-sm md:text-base hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 dark:from-white dark:to-gray-200 dark:text-gray-900"
          >
            Plan Your Custom Trip
          </a>
        </div>
      </div>
    </section>
  );
}
