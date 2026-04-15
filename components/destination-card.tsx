'use client';

import { useState } from 'react';
import Image from 'next/image';
import { MapPin, Calendar, Clock, Map } from 'lucide-react';
import { Destination } from '@/data/destinations';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

interface DestinationCardProps {
  destination: Destination;
  index: number;
}

export function DestinationCard({ destination, index }: DestinationCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const [isOpen, setIsOpen] = useState(false);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <div
        className="group relative h-full animate-fade-in-up"
        style={{
          animationDelay: `${index * 100}ms`,
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Card Container */}
        <div className="relative h-56 sm:h-72 md:h-96 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 bg-card">
          {/* Image */}
          <Image
            src={destination.image}
            alt={destination.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
          />

          {/* Overlay */}
          <div
            className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent transition-all duration-500 ${isHovered ? 'opacity-100' : 'opacity-90'
              }`}
          />

          {/* Content */}
          <div className="absolute inset-0 flex flex-col justify-end p-6 pointer-events-none">
            {/* Title */}
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-1 md:mb-2">{destination.name}</h3>

            {/* Description - Animated */}
            <p
              className={`text-gray-100 text-xs sm:text-sm leading-relaxed mb-2 md:mb-4 line-clamp-2 transition-all duration-500 transform md:${isHovered
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-4'
                } opacity-100 translate-y-0`}
            >
              {destination.description}
            </p>

            {/* Details - Animated */}
            <div
              className={`hidden md:grid grid-cols-3 gap-3 transition-all duration-500 transform ${isHovered
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-4'
                }`}
            >
              <div className="flex items-center gap-2 text-xs">
                <Calendar size={16} className="text-accent flex-shrink-0" />
                <span className="text-gray-200">{destination.bestTime.split(',')[0]}</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <Clock size={16} className="text-accent flex-shrink-0" />
                <span className="text-gray-200">{destination.duration}</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <MapPin size={16} className="text-accent flex-shrink-0" />
                <span className="text-gray-200 truncate">{destination.name}</span>
              </div>
            </div>

            {/* Highlights - Animated */}
            <div
              className={`hidden md:block mt-4 transition-all duration-500 transform ${isHovered
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-4'
                }`}
            >
              <p className="text-xs text-gray-300 mb-2 font-semibold">Top Highlights:</p>
              <div className="flex flex-wrap gap-2 pointer-events-auto">
                {destination.highlights.slice(0, 3).map((highlight, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 bg-accent/20 text-accent text-xs rounded-full border border-accent/40"
                  >
                    {highlight}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA Button - Animated */}
            <div className="pointer-events-auto">
              <DialogTrigger asChild>
                <button
                  className={`mt-3 md:mt-6 px-3 py-1.5 md:px-4 md:py-2 bg-accent text-white rounded-full font-semibold hover:bg-opacity-90 transition-all duration-500 transform text-center text-xs md:text-sm md:${isHovered
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-4'
                    } opacity-100 translate-y-0`}
                >
                  Explore More
                </button>
              </DialogTrigger>
            </div>
          </div>
        </div>
      </div>

      <DialogContent className="sm:max-w-[700px] max-h-[90vh] bg-card border-border shadow-2xl p-0 overflow-hidden rounded-2xl">
        <div className="relative h-48 sm:h-64 w-full">
          <Image
            src={destination.image}
            alt={destination.name}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-black/40" />
          <div className="absolute bottom-3 sm:bottom-4 left-4 sm:left-6">
            <DialogTitle className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground">
              {destination.name}
            </DialogTitle>
            <div className="flex flex-wrap items-center gap-4 mt-2">
              <div className="flex items-center gap-1.5 text-sm text-foreground/80">
                <Calendar size={16} className="text-accent" />
                <span>{destination.bestTime}</span>
              </div>
              <div className="flex items-center gap-1.5 text-sm text-foreground/80">
                <Clock size={16} className="text-accent" />
                <span>{destination.duration}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 sm:p-6 overflow-y-auto max-h-[55vh] custom-scrollbar">
          <DialogDescription className="text-sm sm:text-base text-foreground/80 leading-relaxed mb-4 sm:mb-6">
            {destination.description}
          </DialogDescription>

          <div className="space-y-3 sm:space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-foreground flex items-center gap-2">
              <Map className="text-accent" />
              Places to Explore
            </h3>

            <div className="grid gap-3">
              {destination.explorations?.map((place, idx) => (
                <div key={idx} className="bg-background/50 border border-border/50 rounded-xl p-3 sm:p-4 hover:bg-background transition-colors">
                  <h4 className="font-semibold text-base sm:text-lg text-primary mb-1">{place.name}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{place.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-border flex justify-end gap-3 pb-2">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                setIsOpen(false);
                setTimeout(() => {
                  const elem = document.getElementById('contact');
                  if (elem) {
                    elem.scrollIntoView({ behavior: 'smooth' });
                  }
                }, 300);
              }}
              className="px-6 py-2.5 bg-accent text-white rounded-full font-semibold hover:bg-opacity-90 transition-all text-sm w-full sm:w-auto text-center"
            >
              Book This Trip
            </a>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
