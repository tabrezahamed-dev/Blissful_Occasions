import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, MapPin, Phone } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer
      className="relative bg-gray-950 text-gray-200 pt-12 pb-8"
      aria-labelledby="footer-heading"
    >
      {/* Subtle linear gradient background */}
      <div className="absolute inset-0 bg-gradient-to-t from-gray-950 to-gray-900" />

      <div className="relative container mx-auto max-w-4xl px-4">
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-8 mb-8 justify-center">
          {/* Column 1: Company Info */}
          <div className="flex flex-col items-center sm:items-start">
            <h3
              id="footer-heading"
              className="text-xl sm:text-2xl font-semibold font-sf-pro text-white mb-4 tracking-tight"
            >
              Blissful Occasions
            </h3>
            <p className="text-gray-200 text-sm sm:text-base font-sf-pro mb-4 leading-relaxed max-w-[150px] sm:max-w-xs text-center sm:text-left">
              Crafting timeless moments with artistry and precision.
            </p>
            <div className="flex space-x-3 justify-center sm:justify-start">
              <SocialIcon icon={<Facebook size={16} className="sm:w-[20px] sm:h-[20px]" />} href="https://facebook.com" label="Facebook" />
              <SocialIcon icon={<Instagram size={16} className="sm:w-[20px] sm:h-[20px]" />} href="https://instagram.com" label="Instagram" />
              <SocialIcon icon={<Twitter size={16} className="sm:w-[20px] sm:h-[20px]" />} href="https://twitter.com" label="Twitter" />
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="flex flex-col items-center sm:items-start">
            <h3 className="text-lg sm:text-xl font-semibold font-sf-pro text-white mb-4 tracking-tight">
              Quick Links
            </h3>
            <ul className="space-y-3">
              <FooterLink to="/">Home</FooterLink>
              <FooterLink to="/services">Services</FooterLink>
              <FooterLink to="/about">About Us</FooterLink>
              <FooterLink to="/contact">Contact</FooterLink>
            </ul>
          </div>

          {/* Column 3: Blogs */}
          <div className="flex flex-col items-center sm:items-start">
            <h3 className="text-lg sm:text-xl font-semibold font-sf-pro text-white mb-4 tracking-tight">
              Event Management Blogs
            </h3>
            <ul className="space-y-3">
              <FooterLink to="/blogs/wedding-planning">Wedding Planning Tips</FooterLink>
              <FooterLink to="/blogs/corporate-events">Corporate Event Trends</FooterLink>
              <FooterLink to="/blogs/destination-events">Destination Event Guide</FooterLink>
              <FooterLink to="/blogs/event-design">Event Design Inspiration</FooterLink>
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div className="flex flex-col items-center sm:items-start">
            <h3 className="text-lg sm:text-xl font-semibold font-sf-pro text-white mb-4 tracking-tight">
              Contact Info
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start justify-center sm:justify-start">
                <MapPin className="mr-3 mt-1 text-gray-400" size={16} aria-hidden="true" />
                <span className="text-gray-200 text-sm sm:text-base font-sf-pro">
                  33rd St, GKM Colony, Chennai, Tamil Nadu
                </span>
              </li>
              <li className="flex items-center justify-center sm:justify-start">
                <Phone className="mr-3 text-gray-400" size={16} aria-hidden="true" />
                <span className="text-gray-200 text-sm sm:text-base font-sf-pro">
                  +91 7358569113 / +91 9677242646
                </span>
              </li>
              <li className="flex items-center justify-center sm:justify-start">
                <Mail className="mr-3 text-gray-400" size={16} aria-hidden="true" />
                <span className="text-gray-200 text-sm sm:text-base font-sf-pro">
                  blissfuloccasion@gmail.com
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800/50 my-6 sm:my-8" aria-hidden="true"></div>

        {/* Bottom Note */}
        <div className="text-center">
          <p className="text-gray-200 text-sm sm:text-base font-sf-pro mb-3 leading-relaxed">
            Embracing joyful moments, crafting blissful memories.
          </p>
          <p className="text-gray-300 text-xs sm:text-sm font-sf-pro href:www.dimatrix.in " >
            © {new Date().getFullYear()} Dimatrix services. All rights reserved.
          </p>
        </div>
      </div>

      <style>{`
        .font-sf-pro {
          font-family: 'SF Pro Display', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }
        .underline-slide {
          position: relative;
          display: inline-block;
        }
        .underline-slide::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0;
          width: 0;
          height: 1px;
          background-color: #9ca3af;
          transition: width 0.25s ease-in-out;
        }
        .underline-slide:hover::after {
          width: 100%;
        }
        .social-icon {
          transition: transform 0.25s ease-in-out, background-color 0.25s ease-in-out;
        }
        .social-icon:hover {
          transform: scale(1.1);
          background-color: #4b5563;
        }
        @media (max-width: 640px) {
          .social-icon {
            width: 2rem;
            height: 2rem;
          }
          .text-xl {
            font-size: 1rem;
          }
          .text-base {
            font-size: 0.875rem;
          }
          .text-sm {
            font-size: 0.75rem;
          }
          .text-xs {
            font-size: 0.6875rem;
          }
          .max-w-xs {
            max-width: 150px;
          }
        }
      `}</style>
    </footer>
  );
};

interface SocialIconProps {
  icon: React.ReactNode;
  href: string;
  label: string;
}

const SocialIcon: React.FC<SocialIconProps> = ({ icon, href, label }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gray-800/50 flex items-center justify-center text-gray-200 hover:text-white social-icon"
    aria-label={`Visit our ${label} page`}
  >
    {icon}
  </a>
);

interface FooterLinkProps {
  to: string;
  children: React.ReactNode;
}

const FooterLink: React.FC<FooterLinkProps> = ({ to, children }) => (
  <li>
    <Link
      to={to}
      className="text-gray-200 hover:text-white underline-slide text-sm sm:text-base font-sf-pro transition-colors duration-200"
    >
      {children}
    </Link>
  </li>
);

export default Footer;