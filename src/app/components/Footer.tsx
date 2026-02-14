import { Link } from 'react-router';
import { Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export function Footer() {
  const { theme } = useTheme();
  
  return (
    <footer className={`relative z-10 backdrop-blur-sm border-t py-12 ${
      theme === 'dark' 
        ? 'bg-black/50 border-white/10 text-white/80' 
        : 'bg-black/20 border-white/20 text-[#F5EDEB]'
    }`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="text-2xl font-bold tracking-wider mb-4">
              <span className={theme === 'dark' ? 'text-[#9CC9E3]' : 'text-white'}>ARCH</span>
              <span className={theme === 'dark' ? 'text-[#D0BB57]' : 'text-[#D4AF6A]'}>STUDIO</span>
            </div>
            <p className="text-sm leading-relaxed">
              Creating timeless architectural masterpieces that blend innovation with elegance.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className={`font-semibold mb-4 tracking-wider uppercase text-sm ${
              theme === 'dark' ? 'text-white' : 'text-white'
            }`}>
              Quick Links
            </h4>
            <div className="flex flex-col space-y-2">
              <Link to="/" className={`text-sm transition-colors ${
                theme === 'dark' ? 'hover:text-[#9CC9E3]' : 'hover:text-white hover:brightness-125'
              }`}>Home</Link>
              <Link to="/projects" className={`text-sm transition-colors ${
                theme === 'dark' ? 'hover:text-[#9CC9E3]' : 'hover:text-white hover:brightness-125'
              }`}>Projects</Link>
              <Link to="/services" className={`text-sm transition-colors ${
                theme === 'dark' ? 'hover:text-[#9CC9E3]' : 'hover:text-white hover:brightness-125'
              }`}>Services</Link>
              <Link to="/blog" className={`text-sm transition-colors ${
                theme === 'dark' ? 'hover:text-[#9CC9E3]' : 'hover:text-white hover:brightness-125'
              }`}>Blog</Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className={`font-semibold mb-4 tracking-wider uppercase text-sm ${
              theme === 'dark' ? 'text-white' : 'text-white'
            }`}>
              Contact
            </h4>
            <div className="flex flex-col space-y-2 text-sm">
              <p>123 Architecture Ave</p>
              <p>New York, NY 10001</p>
              <p>info@KPCONSTRUCTION.com</p>
              <p>+1 (555) 123-4567</p>
            </div>
          </div>

          {/* Social Media */}
          <div>
            <h4 className={`font-semibold mb-4 tracking-wider uppercase text-sm ${
              theme === 'dark' ? 'text-white' : 'text-white'
            }`}>
              Follow Us
            </h4>
            <div className="flex space-x-4">
              <a href="#" className={`transition-colors ${
                theme === 'dark' ? 'hover:text-[#9CC9E3]' : 'hover:text-white hover:brightness-125'
              }`}>
                <Facebook size={20} />
              </a>
              <a href="#" className={`transition-colors ${
                theme === 'dark' ? 'hover:text-[#9CC9E3]' : 'hover:text-white hover:brightness-125'
              }`}>
                <Instagram size={20} />
              </a>
              <a href="#" className={`transition-colors ${
                theme === 'dark' ? 'hover:text-[#9CC9E3]' : 'hover:text-white hover:brightness-125'
              }`}>
                <Twitter size={20} />
              </a>
              <a href="#" className={`transition-colors ${
                theme === 'dark' ? 'hover:text-[#9CC9E3]' : 'hover:text-white hover:brightness-125'
              }`}>
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className={`border-t pt-8 text-center text-sm ${
          theme === 'dark' ? 'border-white/10' : 'border-white/20'
        }`}>
          <p>&copy; 2026 KPConstruction. All rights reserved. Designed with passion for architecture.</p>
        </div>
      </div>
    </footer>
  );
}