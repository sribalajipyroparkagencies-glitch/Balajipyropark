import React from 'react';
import { useSettings } from '../../contexts/SettingsContext';

const images = [
  "/Brand/brand1.jpg",
  "/Brand/brand2.jpg",
  "/Brand/brand3.jpg",
  "/Brand/brand4.jpg"
];

export default function ProductMarquee() {
  const { settings } = useSettings();
  
  const baseImages = settings.brandImages?.length > 0 ? settings.brandImages : [
    "/Brand/brand1.jpg",
    "/Brand/brand2.jpg",
    "/Brand/brand3.jpg",
    "/Brand/brand4.jpg"
  ];
  
  const marqueeItems = [...baseImages, ...baseImages, ...baseImages, ...baseImages];

  return (
    <section className="py-16 bg-navy overflow-hidden relative border-y border-white/10">
      <div className="container mx-auto px-4 mb-8 text-center">
        <h2 className="text-3xl font-black text-white uppercase tracking-wider">
          {settings.brandName || "Our Brands"}
        </h2>
        <div className="w-24 h-1 bg-yellow mx-auto mt-4 rounded-full"></div>
      </div>

      {/* Marquee Container */}
      <div className="relative w-full flex overflow-hidden group">
        
        {/* Gradient Fades for Smooth Edges */}
        <div className="absolute left-0 top-0 w-32 h-full bg-gradient-to-r from-navy to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-navy to-transparent z-10 pointer-events-none"></div>

        {/* Animated Track */}
        <div className="flex animate-marquee group-hover:[animation-play-state:paused] whitespace-nowrap">
          {marqueeItems.map((src, idx) => (
            <div 
              key={idx} 
              className="flex-shrink-0 w-64 md:w-80 h-48 mx-4 rounded-2xl overflow-hidden shadow-xl border border-white/5 relative cursor-pointer transform transition-transform duration-300 hover:scale-105"
            >
              <img 
                src={src} 
                alt={`Our Brand ${idx}`} 
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-navy/40 hover:bg-transparent transition-colors duration-300"></div>
            </div>
          ))}
        </div>
      </div>
      
    </section>
  );
}
