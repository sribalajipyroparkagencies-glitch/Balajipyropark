import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { getGallery } from '../services/api';

export default function Videos() {
  const [dbVideos, setDbVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const items = await getGallery('video');
        setDbVideos(items);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const allVideos = [...dbVideos];

  return (
    <div className="bg-gray-50 min-h-screen pb-24">
      <Helmet>
        <title>Sivakasi Crackers Videos | Sri Balaji Agencies Demostration</title>
        <meta name="description" content="Watch high-quality video demonstrations of our premium Sivakasi crackers and fireworks before you buy." />
      </Helmet>

      {/* Banner Section */}
      <div className="bg-navy py-16 text-center text-white bg-cover bg-center relative overflow-hidden">
        <div className="absolute inset-0 bg-navy opacity-90"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-navy"></div>
        
        <div className="relative z-10 container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-wider mb-4 text-yellow drop-shadow-md">Video Gallery</h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto font-medium">
            Experience the brilliant colors, massive bursts, and thrilling sounds of our premium Sivakasi crackers in action!
          </p>
        </div>
      </div>

      {/* Video Grid */}
      <div className="container mx-auto px-4 py-12 max-w-7xl">
        {loading ? (
          <div className="flex justify-center py-20 text-navy font-bold text-xl">Loading Videos...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allVideos.map((video, i) => (
              <div key={i} className="bg-navy rounded-2xl shadow-xl overflow-hidden hover:shadow-[0_20px_40px_rgba(0,0,0,0.2)] transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 group">
                
                <div className="w-full aspect-video bg-black relative overflow-hidden">
                  <iframe 
                    src={video.url} 
                    title={video.title || `Sri Balaji Firecrackers Demo ${i+1}`}
                    className="absolute top-0 left-0 w-full h-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                    allowFullScreen
                    loading="lazy"
                  ></iframe>
                </div>
                
                <div className="p-5 flex items-center justify-between bg-white group-hover:bg-yellow transition-colors duration-300">
                  <div className="flex flex-col">
                    <h3 className="text-navy font-bold text-lg leading-tight truncate max-w-[200px]" title={video.title || `Cracker Demo #${i + 1}`}>
                      {video.title || `Cracker Demo #${i + 1}`}
                    </h3>
                    <span className="text-gray-500 text-sm font-medium group-hover:text-navy/70">Sri Balaji Agencies</span>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-navy/5 flex items-center justify-center">
                    <svg className="w-5 h-5 text-red-600" fill="currentColor" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg>
                  </div>
                </div>
                
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
