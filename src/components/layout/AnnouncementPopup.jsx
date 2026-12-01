import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Sparkles, ArrowRight } from 'lucide-react';
import { useSettings } from '../../contexts/SettingsContext';

export default function AnnouncementPopup({ forceShow = false, onClosePreview = null }) {
  const { settings, loading } = useSettings();
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (forceShow) {
      setIsOpen(true);
      return;
    }

    if (loading) return;

    // Check if popup is enabled by admin
    const isEnabled = settings?.popupEnabled === true || settings?.popupEnabled === 'true';
    if (!isEnabled) return;

    // Check if user already dismissed it in this session
    const alreadySeen = sessionStorage.getItem('hasSeenAnnouncementPopup');
    if (alreadySeen) return;

    // Delay appearance slightly for smooth feel after page load
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 1200);

    return () => clearTimeout(timer);
  }, [settings, loading, forceShow]);

  const handleClose = () => {
    setIsOpen(false);
    if (!forceShow) {
      sessionStorage.setItem('hasSeenAnnouncementPopup', 'true');
    }
    if (onClosePreview) {
      onClosePreview();
    }
  };

  const handleAction = () => {
    handleClose();
    const link = settings?.popupButtonLink || '/products';
    if (link.startsWith('http://') || link.startsWith('https://')) {
      window.open(link, '_blank');
    } else {
      navigate(link);
    }
  };

  if (!isOpen) return null;

  const title = settings?.popupTitle || '🎉 Special Announcement';
  const message = settings?.popupMessage || 'Welcome to Sri Balaji Agencies! Discover our wide range of Sivakasi firecrackers at wholesale prices.';
  const image = settings?.popupImage;
  const buttonText = settings?.popupButtonText || 'Explore Crackers';
  const fontClass = settings?.popupFont || 'font-jakarta';

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in no-print ${fontClass}`}>
      <div 
        className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 transform transition-all duration-300 animate-scale-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-3 right-3 z-20 bg-black/30 hover:bg-black/60 text-white rounded-full p-2 transition-all duration-200 shadow-sm"
          aria-label="Close Announcement"
        >
          <X size={18} />
        </button>

        {/* Optional Banner Image */}
        {image ? (
          <div className="relative h-48 md:h-56 w-full overflow-hidden bg-navy">
            <img 
              src={image} 
              alt={title} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
          </div>
        ) : (
          <div className="bg-navy text-yellow px-6 py-3.5 flex items-center gap-2.5 border-b border-yellow/20">
            <Sparkles className="text-yellow" size={18} />
            <span className="font-semibold uppercase tracking-widest text-xs">Sri Balaji Agencies</span>
          </div>
        )}

        {/* Content Body */}
        <div className="p-6 md:p-8 text-center space-y-4">
          <h3 className="text-xl md:text-2xl font-bold text-navy leading-snug tracking-tight">
            {title}
          </h3>

          <p className="text-slate-600 text-sm md:text-base leading-relaxed whitespace-pre-line font-normal">
            {message}
          </p>

          {/* Action Buttons */}
          <div className="pt-3 flex flex-col sm:flex-row gap-3 justify-center items-center">
            {buttonText && (
              <button
                onClick={handleAction}
                className="w-full sm:w-auto bg-navy hover:bg-navy/90 text-yellow font-bold px-7 py-3 rounded-xl shadow-md hover:shadow-lg active:scale-95 transition-all duration-200 flex items-center justify-center gap-2 text-sm md:text-base tracking-wide"
              >
                <span>{buttonText}</span>
                <ArrowRight size={18} />
              </button>
            )}
            <button
              onClick={handleClose}
              className="w-full sm:w-auto text-gray-500 hover:text-navy font-semibold px-5 py-3 rounded-xl transition-colors text-sm hover:bg-gray-100"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
