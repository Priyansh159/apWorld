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
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const domesticDestinations = destinations.filter((d) => d.category === 'domestic');
  const internationalDestinations = destinations.filter((d) => d.category === 'international');
  const activeDestinations = activeTab === 'domestic' ? domesticDestinations : internationalDestinations;

  return (
    <section ref={sectionRef} className="py-20 px-4 md:px-6 lg:px-8 bg-gradient-to-b from-background to-primary/5">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Explore Our Destinations
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From the majestic Himalayas to tropical paradises, discover the world&apos;s most enchanting locations
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center gap-4 mb-16">
          {(['domestic', 'international'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 ${
                activeTab === tab
                  ? 'bg-accent text-white shadow-lg shadow-accent/50'
                  : 'bg-card text-foreground hover:bg-primary/20 border border-border'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)} Destinations
            </button>
          ))}
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activeDestinations.map((destination, index) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
              index={index}
            />
          ))}
        </div>

        {/* Additional CTA */}
        <div className={`mt-16 text-center transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <p className="text-lg text-muted-foreground mb-6">
            Ready to start your adventure?
          </p>
          <a
            href="#contact"
            className="inline-block px-10 py-4 bg-gradient-to-r from-blue-500 to-accent text-white rounded-full font-bold hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 transform hover:scale-105"
          >
            Plan Your Trip Today
          </a>
        </div>
      </div>
    </section>
  );
}
