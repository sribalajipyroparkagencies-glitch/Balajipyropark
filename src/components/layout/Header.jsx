import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import logo from '../../assets/logo.png';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { 
      name: 'Gallery', 
      dropdown: [
        { name: 'Photos', path: '/gallery' },
        { name: 'Videos', path: '/videos' }
      ]
    },
    { name: 'About', path: '/about' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact Us', path: '/contact' },
  ];

  return (
    <header className="bg-navy text-white sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <div className="text-2xl font-bold text-yellow">
            <Link to="/" className="flex items-center gap-2">
              <img src={logo} alt="Sri Balaji Agencies Logo" className="h-16 md:h-30 w-auto object-contain drop-shadow-md" />
              <span className="hidden sm:inline">Sri Balaji Agencies</span>
            </Link>
          </div>
          
          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-6 items-center">
            {navLinks.map((link) => (
              link.dropdown ? (
                <div key={link.name} className="relative group">
                  <button className="px-3 py-2 rounded-md font-medium transition-colors hover:bg-yellow hover:text-navy flex items-center gap-1 cursor-pointer outline-none">
                    {link.name}
                    <svg className="w-4 h-4 transition-transform group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                  </button>
                  <div className="absolute left-0 mt-0 pt-2 w-40 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                    <div className="bg-white rounded-md shadow-xl py-2 flex flex-col border border-gray-100">
                      {link.dropdown.map(drop => (
                        <Link 
                          key={drop.name} 
                          to={drop.path} 
                          className="px-4 py-2 text-navy hover:bg-gray-100 hover:text-blue-600 font-medium transition-colors text-sm"
                        >
                          {drop.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`px-3 py-2 rounded-md font-medium transition-colors ${
                    location.pathname === link.path
                      ? 'bg-yellow text-navy'
                      : 'hover:bg-yellow hover:text-navy'
                  }`}
                >
                  {link.name}
                </Link>
              )
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col space-y-2">
              {navLinks.map((link) => (
                link.dropdown ? (
                  <div key={link.name} className="flex flex-col space-y-1 mt-2">
                    <div className="px-3 py-1 text-yellow/80 font-bold uppercase text-xs tracking-wider">{link.name}</div>
                    {link.dropdown.map(drop => (
                      <Link
                        key={drop.name}
                        to={drop.path}
                        onClick={() => setIsOpen(false)}
                        className={`pl-6 pr-3 py-2 rounded-md font-medium ${
                          location.pathname === drop.path
                            ? 'bg-yellow text-navy'
                            : 'hover:bg-yellow hover:text-navy'
                        }`}
                      >
                        {drop.name}
                      </Link>
                    ))}
                  </div>
                ) : (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`px-3 py-2 rounded-md font-medium ${
                      location.pathname === link.path
                        ? 'bg-yellow text-navy'
                        : 'hover:bg-yellow hover:text-navy'
                    }`}
                  >
                    {link.name}
                  </Link>
                )
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
