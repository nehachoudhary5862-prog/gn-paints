import { Link, useLocation } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Youtube, ArrowUp, Phone } from 'lucide-react';
import Logo from './Logo';

const socialLinks = [
  { icon: Facebook, href: 'https://facebook.com/gurunanakpaints', label: 'Facebook' },
  { icon: Instagram, href: 'https://instagram.com/gurunanakpaints', label: 'Instagram' },
  { icon: Twitter, href: 'https://twitter.com/gurunanakpaints', label: 'Twitter' },
  { icon: Youtube, href: 'https://youtube.com/gurunanakpaints', label: 'YouTube' },
];

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Products', href: '/#products' },
  { label: 'Color Shades', href: '/#colors' },
  { label: 'Gallery', href: '/#gallery' },
  { label: 'Contact', href: '/contact' },
];

const productLinks = [
  'Interior Paints',
  'Exterior Paints',
  'Primers',
  'Wood Finishes',
  'Waterproof Coatings',
];

export default function Footer() {
  const location = useLocation();

  const scrollToSection = (href: string) => {
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleHashClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('/#')) {
      e.preventDefault();
      if (location.pathname !== '/') {
        window.location.href = href;
      } else {
        scrollToSection(href.slice(1));
      }
    }
  };

  return (
    <footer className="bg-primary relative overflow-hidden">
      {/* Decorative top border */}
      <div className="h-1 bg-gradient-to-r from-secondary via-orange-400 to-secondary" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <Logo className="w-12 h-12" />
              <div>
                <span className="text-white font-heading font-extrabold text-lg leading-none block">
                  GURU NANAK
                </span>
                <span className="text-secondary font-body text-xs tracking-widest uppercase">
                  Paint Store
                </span>
              </div>
            </div>
            <p className="text-white/50 font-body text-sm leading-relaxed mb-6">
              Your trusted partner for premium paints and coatings since 2009. Transforming
              spaces with quality and care.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center hover:bg-secondary hover:scale-110 transition-all duration-300"
                >
                  <social.icon className="text-white" size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-heading font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  {link.href.startsWith('/#') ? (
                    <a
                      href={link.href}
                      onClick={(e) => handleHashClick(e, link.href)}
                      className="text-white/50 font-body text-sm hover:text-secondary transition-colors cursor-pointer"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      to={link.href}
                      className="text-white/50 font-body text-sm hover:text-secondary transition-colors cursor-pointer"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-white font-heading font-bold mb-6">Products</h4>
            <ul className="space-y-3">
              {productLinks.map((link) => (
                <li key={link}>
                  <a
                    href="/#products"
                    onClick={(e) => handleHashClick(e, '/#products')}
                    className="text-white/50 font-body text-sm hover:text-secondary transition-colors cursor-pointer"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-heading font-bold mb-6">Contact</h4>
            <div className="space-y-3 text-white/50 font-body text-sm">
              <p>123 Main Market Road, Near Gurudwara Sahib, Amritsar, Punjab</p>
              <a href="tel:+919876543210" className="flex items-center gap-2 hover:text-secondary transition-colors">
                <Phone size={14} />
                +91 98765 43210
              </a>
              <a href="mailto:info@gurunanakpaints.com" className="hover:text-secondary transition-colors">
                info@gurunanakpaints.com
              </a>
              <p>Mon - Sat: 9AM - 8PM</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 font-body text-sm">
            &copy; {new Date().getFullYear()} Guru Nanak Paint Store. All rights reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-lg bg-secondary/20 flex items-center justify-center hover:bg-secondary transition-all duration-300 cursor-pointer"
            aria-label="Scroll to top"
          >
            <ArrowUp className="text-white" size={18} />
          </button>
        </div>
      </div>
    </footer>
  );
}
