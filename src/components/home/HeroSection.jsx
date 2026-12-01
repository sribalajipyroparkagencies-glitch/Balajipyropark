import { Link } from 'react-router-dom';
import { Download, Sparkles, Phone, Mail } from 'lucide-react';
import { useSettings } from '../../contexts/SettingsContext';
import { FaInstagram, FaYoutube, FaWhatsapp } from 'react-icons/fa';

export default function HeroSection() {
  const { settings } = useSettings();

  return (
    <section className="relative w-full min-h-[90vh] bg-navy overflow-hidden flex items-center justify-center pt-16 pb-12">
      {/* Background Video */}
      <video 
        autoPlay 
        loop 
        muted 
        playsInline 
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source src="/0303.mp4" type="video/mp4" />
      </video>
      
      {/* Dark Overlays for Readability */}
      <div className="absolute inset-0 bg-navy/20 z-0"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/0 to-transparent z-0"></div>

      {/* Huge Background Text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 overflow-hidden">
        {/* Visually hidden SEO H1 - screen readers and search engines can read this */}
        <span className="sr-only">Sivakasi Crackers Online – Quality Fireworks at Best Prices | Sri Balaji Agencies</span>
        {/* Decorative background text - purely visual, not h1 */}
        <div className="text-[20vw] md:text-[25vw] font-black text-white/10 leading-none select-none tracking-tighter" aria-hidden="true">
          BALAJI
        </div>
      </div>

      {/* Floating Sparkles/Particles in Background */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 left-[10%] w-3 h-3 bg-yellow rounded-full shadow-[0_0_15px_#F2C300] animate-pulse"></div>
        <div className="absolute top-1/3 right-[15%] w-2 h-2 bg-white rounded-full shadow-[0_0_10px_white] animate-ping delay-700"></div>
        <div className="absolute bottom-1/4 left-[20%] w-2 h-2 bg-yellow rounded-full shadow-[0_0_15px_#F2C300] animate-bounce delay-1000"></div>
        <div className="absolute bottom-1/3 right-[10%] w-4 h-4 bg-white/30 rounded-full blur-[2px] animate-pulse delay-500"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10 flex flex-col items-center justify-center h-full max-w-[1200px]">
        
        {/* Centered Content */}
        <div className="w-full max-w-4xl text-white text-center px-4 pt-10">
          <h2 className="mb-8 drop-shadow-lg leading-tight flex flex-col items-center gap-1 md:gap-3">
            <span className="font-['Kaushan_Script'] text-white text-6xl md:text-7xl xl:text-[110px] transform -rotate-2 font-normal drop-shadow-md">Sri Balaji</span>
            <span className="font-['Montserrat'] text-yellow text-5xl md:text-6xl xl:text-[85px] tracking-[0.1em] uppercase pl-2 mt-2 font-black">AGENCIES</span>
          </h2>
          <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto font-medium leading-relaxed drop-shadow-md">
            Express your joy through premium fireworks that evolve with your mood and energy. Every celebration holds a different story.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link to="/products" className="bg-yellow text-navy font-black py-4 px-8 rounded-full hover:bg-white transition-all duration-300 shadow-[0_10px_20px_rgba(0,0,0,0.3)] hover:-translate-y-1 hover:shadow-[0_15px_25px_rgba(0,0,0,0.4)] flex items-center justify-center gap-2">
              <Sparkles className="w-5 h-5" />
              Order Crackers
            </Link>
            <a 
              href={settings.pricelistUrl || "#"} 
              target={settings.pricelistUrl ? "_blank" : "_self"} 
              rel="noopener noreferrer" 
              onClick={(e) => !settings.pricelistUrl && e.preventDefault()}
              className="bg-white/10 text-white border border-white/20 font-bold py-4 px-8 rounded-full hover:bg-white/20 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2 backdrop-blur-sm"
            >
              <Download className="w-5 h-5" />
              Download Pricelist
            </a>
          </div>

          {/* Contact Info Row */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-white/90 text-sm md:text-base font-medium">
            {settings.phone && (
              <a href={`tel:+91${settings.phone}`} className="flex items-center gap-2 hover:text-yellow transition-colors">
                <Phone size={16} /> +91 {settings.phone}
              </a>
            )}
            {settings.email && settings.phone && <span className="hidden sm:inline opacity-50">|</span>}
            {settings.email && (
              <a href={`mailto:${settings.email}`} className="flex items-center gap-2 hover:text-yellow transition-colors">
                <Mail size={16} /> {settings.email}
              </a>
            )}
          </div>
          
          {/* Social Icons */}
          <div className="mt-12 flex justify-center gap-6 items-center">
            {settings.instagram && (
              <a href={settings.instagram} target="_blank" rel="noopener noreferrer" className="bg-white w-14 h-14 rounded-full flex items-center justify-center text-pink-500 hover:scale-110 shadow-lg transition-transform duration-300">
                <FaInstagram className="w-8 h-8" />
              </a>
            )}
            {settings.youtube && (
              <a href={settings.youtube} target="_blank" rel="noopener noreferrer" className="bg-white w-14 h-14 rounded-full flex items-center justify-center text-red-600 hover:scale-110 shadow-lg transition-transform duration-300">
                <FaYoutube className="w-9 h-9" />
              </a>
            )}
            {settings.whatsapp && (
              <a href={`https://wa.me/91${settings.whatsapp}`} target="_blank" rel="noopener noreferrer" className="bg-white w-14 h-14 rounded-full flex items-center justify-center text-[#25D366] hover:scale-110 shadow-lg transition-transform duration-300">
                <FaWhatsapp className="w-9 h-9" />
              </a>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
