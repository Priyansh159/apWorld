'use client';

import { useState } from 'react';
import Image from 'next/image';
import { MapPin, Calendar, Clock } from 'lucide-react';
import { Destination } from '@/data/destinations';

interface DestinationCardProps {
  destination: Destination;
  index: number;
}

export function DestinationCard({ destination, index }: DestinationCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [showVideo, setShowVideo] = useState(false);

  return (
    <div
      className="group relative h-full animate-fade-in-up"
      style={{
        animationDelay: `${index * 100}ms`,
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Card Container */}
      <div className="relative h-96 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 bg-card">
        {/* Image/Video */}
        {showVideo ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          >
            <source src={destination.videoUrl} type="video/mp4" />
          </video>
        ) : (
          <Image
            src={destination.image}
            alt={destination.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
          />
        )}

        {/* Overlay */}
        <div
          className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent transition-all duration-500 ${
            isHovered ? 'opacity-100' : 'opacity-90'
          }`}
        />

        {/* Play Button */}
        <button
          onClick={() => setShowVideo(!showVideo)}
          className={`absolute top-4 right-4 p-3 bg-white/30 hover:bg-white/50 backdrop-blur-sm rounded-full transition-all duration-300 transform ${
            isHovered ? 'scale-110 opacity-100' : 'scale-90 opacity-0'
          }`}
        >
          {showVideo ? (
            <span className="text-white text-xs font-semibold">View Image</span>
          ) : (
            <span className="text-white text-xs font-semibold">Play Video</span>
          )}
        </button>

        {/* Content */}
        <div className="absolute inset-0 flex flex-col justify-end p-6">
          {/* Title */}
          <h3 className="text-3xl font-bold text-white mb-2">{destination.name}</h3>

          {/* Description - Animated */}
          <p
            className={`text-gray-100 text-sm leading-relaxed mb-4 line-clamp-2 transition-all duration-500 transform ${
              isHovered
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-4'
            }`}
          >
            {destination.description}
          </p>

          {/* Details - Animated */}
          <div
            className={`grid grid-cols-3 gap-3 transition-all duration-500 transform ${
              isHovered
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
            className={`mt-4 transition-all duration-500 transform ${
              isHovered
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-4'
            }`}
          >
            <p className="text-xs text-gray-300 mb-2 font-semibold">Top Highlights:</p>
            <div className="flex flex-wrap gap-2">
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
          <a
            href="#contact"
            className={`mt-6 px-4 py-2 bg-accent text-white rounded-full font-semibold hover:bg-opacity-90 transition-all duration-500 transform text-center text-sm ${
              isHovered
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-4'
            }`}
          >
            Explore & Book
          </a>
        </div>
      </div>
    </div>
  );
}
