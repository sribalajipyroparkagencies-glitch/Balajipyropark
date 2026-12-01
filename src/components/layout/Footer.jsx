import { Link } from 'react-router-dom';
import logo from '../../assets/logo.png';
import { useSettings } from '../../contexts/SettingsContext';
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa';

export default function Footer() {
  const { settings } = useSettings();
  return (
    <footer className="bg-navy text-white pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <Link to="/" className="inline-block mb-4">
              <img src={logo} alt="Sri Balaji Agencies Logo" className="h-16 w-auto object-contain drop-shadow-md" />
            </Link>
            <h3 className="text-xl font-bold text-yellow mb-2 hidden">Sri Balaji Agencies</h3>
            <p className="text-sm">
              Your trusted partner for high-quality Sivakasi crackers and fireworks. We bring light and joy to your celebrations.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-yellow transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-yellow transition-colors">About Us</Link></li>
              <li><Link to="/gallery" className="hover:text-yellow transition-colors">Gallery</Link></li>
              <li><Link to="/contact" className="hover:text-yellow transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-4">Products</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/products" className="hover:text-yellow transition-colors">Fancy Crackers</Link></li>
              <li><Link to="/products" className="hover:text-yellow transition-colors">Gift Boxes</Link></li>
              <li><Link to="/products" className="hover:text-yellow transition-colors">Sparklers</Link></li>
              <li><Link to="/products" className="hover:text-yellow transition-colors">Flower Pots</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-4">Contact Info</h4>
            <ul className="space-y-2 text-sm">
              <li>Sivakasi, Tamil Nadu</li>
              <li>Phone: +91 {settings.phone || "9876543210"}</li>
              <li className="break-all">Email: {settings.email || "info@sribalajipyropark.com"}</li>
            </ul>
            
            {/* Dynamic Social Links */}
            <div className="flex gap-4 mt-6">
              {settings.facebook && (
                <a href={settings.facebook} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-yellow hover:text-navy transition-colors">
                  <FaFacebook size={16} />
                </a>
              )}
              {settings.instagram && (
                <a href={settings.instagram} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-yellow hover:text-navy transition-colors">
                  <FaInstagram size={16} />
                </a>
              )}
              {settings.youtube && (
                <a href={settings.youtube} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-yellow hover:text-navy transition-colors">
                  <FaYoutube size={16} />
                </a>
              )}
              {settings.twitter && (
                <a href={settings.twitter} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-yellow hover:text-navy transition-colors">
                  <FaTwitter size={16} />
                </a>
              )}
            </div>
          </div>
        </div>
        
        {/* Statutory Disclaimer & Compliance */}
        <div className="bg-yellow border border-yellow p-6 rounded-md mb-8 shadow-inner">
          <h4 className="text-navy font-bold text-lg mb-3">Statutory Disclaimer & Compliance</h4>
          <p className="text-sm leading-relaxed text-navy text-justify">
            As per 2018 supreme court order, online sale of firecrackers are not permitted! We value our customers and at the same time, respect jurisdiction. We request you to add your products to the cart and submit the required crackers through the enquiry button. We will contact you within 24 hrs and confirm the order through WhatsApp or phone call. Please add and submit your enquiries and enjoy your Diwali with Sri Balaji Agencies. <strong className="font-bold">Our License No.</strong> Sri Balaji Agencies as a company following 100% legal & statutory compliances and all our shops, go-downs are maintained as per the explosive acts. We send the parcels through registered and legal transport service providers as like every other major companies in Sivakasi is doing so.
          </p>
        </div>

        <div className="border-t border-gray-700 pt-6 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Sri Balaji Agencies. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
