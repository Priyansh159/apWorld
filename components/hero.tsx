'use client';

import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';

export function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section id="home" className="relative h-screen overflow-hidden">
      {/* Video Background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source
          src="https://videos.pexels.com/video-files/3042379/3042379-hd_1920_1080_30fps.mp4"
          type="video/mp4"
        />
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center px-4 text-center">
        <div
          className={`transform transition-all duration-1000 ${
            isVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-10'
          }`}
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 leading-tight">
            Discover the World&apos;s
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-green-300 to-blue-400">
              Most Beautiful Destinations
            </span>
          </h1>

          <p className="text-lg md:text-xl text-gray-100 mb-8 max-w-2xl mx-auto leading-relaxed">
            Explore pristine landscapes, vibrant cultures, and unforgettable adventures across India and Southeast Asia. Your perfect journey awaits.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#domestic"
              className="px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-full font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 transform hover:scale-105"
            >
              Explore Domestic
            </a>
            <a
              href="#international"
              className="px-8 py-4 bg-white/20 backdrop-blur-sm text-white rounded-full font-semibold border border-white/30 hover:bg-white/30 transition-all duration-300 transform hover:scale-105"
            >
              International Tours
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div
          className={`absolute bottom-8 transform transition-all duration-1000 ${
            isVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="animate-bounce flex flex-col items-center">
            <span className="text-white text-sm font-medium mb-2">Scroll to explore</span>
            <ChevronDown className="text-white" size={24} />
          </div>
        </div>
      </div>
    </section>
  );
}
