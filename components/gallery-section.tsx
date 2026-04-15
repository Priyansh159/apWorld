'use client';

import { useState, useEffect, useRef } from 'react';
import { tourismVideos } from '@/data/videos';
import { X } from 'lucide-react';

export function GallerySection() {
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [randomOrder, setRandomOrder] = useState<string[]>([]);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Randomize video order on mount
    const shuffled = [...tourismVideos].sort(() => Math.random() - 0.5);
    setRandomOrder(shuffled.map((v) => v.id));
  }, []);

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

  const sortedVideos = randomOrder
    .map((id) => tourismVideos.find((v) => v.id === id))
    .filter(Boolean) as typeof tourismVideos;

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="py-12 md:py-20 px-4 md:px-6 lg:px-8 bg-gradient-to-b from-primary/5 to-background"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div
          className={`text-center mb-8 md:mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-3 md:mb-4 text-foreground">
            Tourism Gallery
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Watch stunning moments from around the world. Click any video to explore in detail.
          </p>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 md:gap-6 mb-8 md:mb-12">
          {sortedVideos.map((video, index) => (
            <div
              key={video.id}
              className="group relative overflow-hidden rounded-xl cursor-pointer animate-fade-in-up"
              style={{
                animationDelay: `${index * 80}ms`,
              }}
              onClick={() => setSelectedVideo(video.id)}
            >
              {/* Thumbnail with overlay */}
              <div className="relative h-56 bg-card border border-border rounded-xl overflow-hidden hover:border-accent transition-colors duration-300">
                <video
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  src={video.videoUrl}
                  poster={video.thumbnail}
                />

                {/* Play Button Overlay */}
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors duration-300 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-white/30 backdrop-blur-sm group-hover:bg-accent/80 transition-all duration-300 flex items-center justify-center transform group-hover:scale-110">
                    <div className="w-0 h-0 border-l-8 border-l-white border-t-5 border-t-transparent border-b-5 border-b-transparent ml-1" />
                  </div>
                </div>

                {/* Info */}
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
                  <h3 className="text-white font-bold text-lg">{video.title}</h3>
                  <p className="text-gray-300 text-sm">{video.category}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className={`text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
          <p className="text-muted-foreground mb-6">
            Explore more destinations and experiences with every visit. New videos added regularly!
          </p>
        </div>
      </div>

      {/* Video Modal */}
      {selectedVideo && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in-up"
          onClick={() => setSelectedVideo(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-card rounded-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedVideo(null)}
              className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 p-1.5 sm:p-2 bg-white/30 hover:bg-white/50 rounded-full transition-all duration-300"
            >
              <X size={18} className="text-white sm:hidden" />
              <X size={24} className="text-white hidden sm:block" />
            </button>

            {/* Video Player */}
            <video
              autoPlay
              controls
              playsInline
              className="w-full h-auto max-h-[80vh] rounded-t-2xl"
              src={tourismVideos.find((v) => v.id === selectedVideo)?.videoUrl}
            />

            {/* Video Info */}
            <div className="p-2.5 sm:p-6 bg-card border-t border-border rounded-b-2xl">
              <h3 className="text-xs sm:text-xl font-bold text-foreground">
                {tourismVideos.find((v) => v.id === selectedVideo)?.title}
              </h3>
              <p className="hidden sm:block text-base text-muted-foreground mt-2">
                {tourismVideos.find((v) => v.id === selectedVideo)?.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
