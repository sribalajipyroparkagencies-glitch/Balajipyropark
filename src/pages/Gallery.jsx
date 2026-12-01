import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Image as ImageIcon } from 'lucide-react';
import { getGallery } from '../services/api';

export default function Gallery() {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const items = await getGallery('photo');
        setPhotos(items);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);
  return (
    <div className="bg-gray-50 min-h-screen pb-24">
      <Helmet>
        <title>Sivakasi Crackers Photos | Sri Balaji Agencies</title>
        <meta name="description" content="View our photo gallery of premium Sivakasi crackers and fireworks." />
      </Helmet>

      {/* Banner Section */}
      <div className="bg-navy py-16 text-center text-white bg-cover bg-center relative overflow-hidden">
        <div className="absolute inset-0 bg-navy opacity-90"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-navy"></div>
        
        <div className="relative z-10 container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-wider mb-4 text-yellow drop-shadow-md">Photo Gallery</h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto font-medium">
            Browse through our extensive collection of high-quality Sivakasi firecrackers.
          </p>
        </div>
      </div>

      {/* Photo Grid */}
      <div className="container mx-auto px-4 py-12 max-w-7xl">
        {loading ? (
          <div className="flex justify-center py-20 text-navy font-bold text-xl">Loading Gallery...</div>
        ) : photos.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-500">
            <ImageIcon className="w-20 h-20 mb-4 text-gray-300" />
            <h2 className="text-2xl font-bold text-navy mb-2">No Photos Yet</h2>
            <p className="text-center max-w-md">We are currently updating our photo gallery. Please check back soon or visit our Videos section to see our crackers in action!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {photos.map(photo => (
              <div key={photo.id} className="rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group">
                <img src={photo.url} alt="Gallery item" className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-500" />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
