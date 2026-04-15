'use client';

import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import Image from 'next/image';
import { testimonials } from '@/data/testimonials';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

export function TestimonialsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number>(0);
  const touchEndX = useRef<number>(0);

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

  // Auto-scroll testimonials
  useEffect(() => {
    if (testimonials.length === 0) return;
    const timer = setInterval(() => {
      setActiveIndex((current) => (current + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [activeIndex]);

  const nextTestimonial = useCallback(() => {
    if (testimonials.length > 0) setActiveIndex((current) => (current + 1) % testimonials.length);
  }, []);

  const prevTestimonial = useCallback(() => {
    if (testimonials.length > 0) setActiveIndex((current) => (current - 1 + testimonials.length) % testimonials.length);
  }, []);

  const goToSlide = useCallback((idx: number) => {
    setActiveIndex(idx);
  }, []);

  // Touch swipe handlers
  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  }, []);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  }, []);

  const handleTouchEnd = useCallback(() => {
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        nextTestimonial();
      } else {
        prevTestimonial();
      }
    }
  }, [nextTestimonial, prevTestimonial]);

  // Memoize star arrays so they don't re-create on every render
  const starArrays = useMemo(() => {
    return testimonials.map(t => [...Array(t.rating)]);
  }, []);

  if (!testimonials || testimonials.length === 0) return null;

  const safeIndex = activeIndex >= testimonials.length ? 0 : activeIndex;

  return (
    <section ref={sectionRef} id="reviews" className="min-h-[85vh] flex flex-col justify-center py-12 px-4 md:px-6 lg:px-8 bg-gradient-to-t from-background to-primary/5 relative overflow-hidden">
      {/* Background aesthetic touches */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[100px] -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full">
        <div className={`text-center mb-8 md:mb-10 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
          {/* <div className="inline-block px-4 py-1.5 rounded-full border border-border bg-card mb-4 text-sm font-semibold tracking-widest text-primary uppercase">
            Customer Satisfaction
          </div> */}
          <h2 className="text-4xl md:text-5xl font-black my-7 text-foreground tracking-tight">
            Journeys That <span className="text-gradient">Inspire</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-light leading-relaxed">
            Read stories from travelers who explored the world with us. Want to get featured? Just send us your images and reviews!
          </p>
        </div>

        <div className={`relative max-w-5xl mx-auto px-2 md:px-12 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>

          {/* Floating Left Button */}
          <button
            onClick={prevTestimonial}
            className="hidden md:flex absolute top-1/2 -translate-y-1/2 md:-left-4 lg:-left-8 z-10 w-12 h-12 items-center justify-center rounded-full bg-white/10 backdrop-blur-md hover:bg-primary hover:text-white transition-all text-foreground shadow-xl border border-white/20"
          >
            <ChevronLeft size={24} />
          </button>

          {/* Main Carousel Card */}
          <div
            className="glass-card rounded-3xl p-5 md:p-8 relative shadow-2xl border-white/10 overflow-hidden text-left"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6 md:gap-8 items-stretch">

              {/* Left Column - Portrait Image (all preloaded, toggle visibility) */}
              <div className="col-span-1 md:col-span-2 relative h-[300px] md:h-full min-h-[300px] lg:min-h-[350px] rounded-2xl overflow-hidden shadow-xl border border-border/50">
                {testimonials.map((testimonial, idx) => (
                  <Image
                    key={`portrait-${testimonial.id}`}
                    src={testimonial.portraitImage}
                    alt="Customer destination"
                    fill
                    priority={idx === 0}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    className={`object-cover transition-opacity duration-500 ${safeIndex === idx ? 'opacity-100' : 'opacity-0'
                      }`}
                    style={{ position: 'absolute' }}
                  />
                ))}
              </div>

              {/* Right Column - Content (all preloaded, toggle visibility) */}
              <div className="col-span-1 md:col-span-3 relative py-2 md:py-4">
                {testimonials.map((testimonial, idx) => (
                  <div
                    key={`content-${testimonial.id}`}
                    className={`flex flex-col justify-between transition-opacity duration-500 ${safeIndex === idx
                      ? 'opacity-100 relative'
                      : 'opacity-0 absolute inset-0 pointer-events-none'
                      }`}
                    aria-hidden={safeIndex !== idx}
                  >
                    {/* Top Half */}
                    <div className="mb-4">
                      <Quote size={32} className="text-primary/20 mb-4" />
                      <div className="flex gap-1 mb-4">
                        {starArrays[idx].map((_, i) => (
                          <Star key={i} className="fill-amber-400 text-amber-400" size={20} />
                        ))}
                      </div>
                      <p className="text-lg md:text-2xl font-medium text-foreground leading-relaxed italic">
                        &quot;{testimonial.text}&quot;
                      </p>
                    </div>

                    {/* Bottom Half */}
                    <div className="flex items-center gap-4 mt-auto pt-4 md:pt-6 border-t border-border/50">
                      <div className="relative w-14 h-14 md:w-16 md:h-16 rounded-full overflow-hidden border-2 border-primary/50 shrink-0">
                        <Image
                          src={testimonial.image}
                          alt={testimonial.name}
                          fill
                          loading={idx === 0 ? 'eager' : 'lazy'}
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <h4 className="font-bold text-base md:text-lg text-foreground">{testimonial.name}</h4>
                        <p className="text-xs md:text-sm text-primary font-medium">{testimonial.location}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </div>

          {/* Floating Right Button */}
          <button
            onClick={nextTestimonial}
            className="hidden md:flex absolute top-1/2 -translate-y-1/2 md:-right-4 lg:-right-8 z-10 w-12 h-12 items-center justify-center rounded-full bg-white/10 backdrop-blur-md hover:bg-primary hover:text-white transition-all text-foreground shadow-xl border border-white/20"
          >
            <ChevronRight size={24} />
          </button>

          {/* Controls */}
          <div className="flex justify-center items-center gap-6 mt-6 md:mt-8">
            <button
              onClick={prevTestimonial}
              className="md:hidden w-10 h-10 flex items-center justify-center rounded-full glass-card hover:bg-primary hover:text-white transition-all text-foreground"
            >
              <ChevronLeft size={20} />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => goToSlide(idx)}
                  className={`w-3 h-3 rounded-full transition-all ${safeIndex === idx ? 'bg-primary w-8' : 'bg-primary/30 hover:bg-primary/50'
                    }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="md:hidden w-10 h-10 flex items-center justify-center rounded-full glass-card hover:bg-primary hover:text-white transition-all text-foreground"
            >
              <ChevronRight size={20} />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
