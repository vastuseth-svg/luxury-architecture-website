import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { Menu, X } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { useTheme } from '../context/ThemeContext';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { theme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/projects', label: 'Projects' },
    { path: '/services', label: 'Services' },
    { path: '/blog', label: 'Blog' },
    { path: '/about', label: 'About' },
    { path: '/contact', label: 'Contact' }
  ];

  const scrolledBg = theme === 'dark' ? 'bg-[#171717]/95' : 'bg-[#B01D00]/95';

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? `${scrolledBg} backdrop-blur-md shadow-lg border-b ${theme === 'dark' ? 'border-white/10' : 'border-white/20'}` 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold tracking-wider">
            <span className={theme === 'dark' ? 'text-[#9CC9E3]' : 'text-white'}>KP</span>
            <span className={theme === 'dark' ? 'text-[#D0BB57]' : 'text-[#D4AF6A]'}>CONSTRUCTION</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium tracking-wider uppercase transition-colors duration-300 ${
                  location.pathname === link.path
                    ? (theme === 'dark' ? 'text-[#D0BB57]' : 'text-[#D4AF6A]')
                    : (theme === 'dark' ? 'text-white/80 hover:text-[#9CC9E3]' : 'text-white/90 hover:text-white')
                }`}
              >
                {link.label}
              </Link>
            ))}
            <ThemeToggle />
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <ThemeToggle />
            <button
              className={theme === 'dark' ? 'text-white/80 hover:text-[#9CC9E3] transition-colors' : 'text-white/90 hover:text-white transition-colors'}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className={`md:hidden mt-4 py-4 border-t ${theme === 'dark' ? 'border-white/10' : 'border-white/20'}`}>
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm font-medium tracking-wider uppercase transition-colors duration-300 ${
                    location.pathname === link.path
                      ? (theme === 'dark' ? 'text-[#D0BB57]' : 'text-[#D4AF6A]')
                      : (theme === 'dark' ? 'text-white/80 hover:text-[#9CC9E3]' : 'text-white/90 hover:text-white')
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}