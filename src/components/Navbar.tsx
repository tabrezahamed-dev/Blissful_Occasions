import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  // Determine if we're in the home hero section (home page and not scrolled)
  const isHomeHero = location.pathname === '/' && !isScrolled;

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 min-h-[80px] flex items-center ${
        isScrolled ? 'bg-white shadow-md py-4' : 'bg-[rgba(255,255,255,0.8)] hover:bg-white py-6'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-full">
          <Link to="/" className="flex items-center" onClick={closeMenu}>
            <span className="font-playfair font-bold text-2xl text-charcoal-800">
              Blissful<span className="text-blush-400">Occasions</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8 items-center">
            <NavLink to="/" isActive={isActive('/')} isHomeHero={isHomeHero}>Home</NavLink>
            <NavLink to="/services" isActive={isActive('/services')} isHomeHero={isHomeHero}>Services</NavLink>
            <NavLink to="/about" isActive={isActive('/about')} isHomeHero={isHomeHero}>About</NavLink>
            <NavLink to="/contact" isActive={isActive('/contact')} isHomeHero={isHomeHero}>Contact</NavLink>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-charcoal-800 focus:outline-none"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white absolute top-full left-0 w-full shadow-lg flex justify-center items-center">
          <div className="flex flex-col py-6 space-y-4 text-center">
            <MobileNavLink to="/" isActive={isActive('/')} onClick={closeMenu} isHomeHero={isHomeHero}>Home</MobileNavLink>
            <MobileNavLink to="/services" isActive={isActive('/services')} onClick={closeMenu} isHomeHero={isHomeHero}>Services</MobileNavLink>
            <MobileNavLink to="/about" isActive={isActive('/about')} onClick={closeMenu} isHomeHero={isHomeHero}>About</MobileNavLink>
            <MobileNavLink to="/contact" isActive={isActive('/contact')} onClick={closeMenu} isHomeHero={isHomeHero}>Contact</MobileNavLink>
          </div>
        </div>
      )}
    </header>
  );
};

interface NavLinkProps {
  to: string;
  isActive: boolean;
  isHomeHero: boolean;
  children: React.ReactNode;
}

const NavLink: React.FC<NavLinkProps> = ({ to, isActive, isHomeHero, children }) => (
  <Link
    to={to}
    className={`text-base font-medium transition-all duration-200 hover:text-blush-400 ${
      isActive ? 'text-blush-400' : 'text-charcoal-700'
    } ${isHomeHero ? 'font-bold' : ''}`}
  >
    {children}
  </Link>
);

interface MobileNavLinkProps extends NavLinkProps {
  onClick: () => void;
}

const MobileNavLink: React.FC<MobileNavLinkProps> = ({ to, isActive, onClick, isHomeHero, children }) => (
  <Link
    to={to}
    className={`text-lg font-medium transition-all duration-200 hover:text-blush-400 ${
      isActive ? 'text-blush-400' : 'text-charcoal-700'
    } ${isHomeHero ? 'font-bold' : ''}`}
    onClick={onClick}
  >
    {children}
  </Link>
);

export default Navbar;