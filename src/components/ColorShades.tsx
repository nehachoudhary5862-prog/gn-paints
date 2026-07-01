import { useState } from 'react';
import { Check } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface ColorSwatch {
  name: string;
  hex: string;
  category: string;
}

const colorShades: ColorSwatch[] = [
  // Reds
  { name: 'Crimson Fire', hex: '#DC2626', category: 'Reds' },
  { name: 'Rose Blush', hex: '#FB7185', category: 'Reds' },
  { name: 'Terracotta', hex: '#C2410C', category: 'Reds' },
  { name: 'Coral Sunset', hex: '#F87171', category: 'Reds' },
  { name: 'Berry Wine', hex: '#9F1239', category: 'Reds' },

  // Oranges & Yellows
  { name: 'Tangerine Dream', hex: '#F97316', category: 'Warm' },
  { name: 'Golden Hour', hex: '#F59E0B', category: 'Warm' },
  { name: 'Mango Tango', hex: '#FB923C', category: 'Warm' },
  { name: 'Sunshine', hex: '#FCD34D', category: 'Warm' },
  { name: 'Honey Amber', hex: '#D97706', category: 'Warm' },

  // Blues
  { name: 'Ocean Depth', hex: '#1E40AF', category: 'Blues' },
  { name: 'Sky Azure', hex: '#38BDF8', category: 'Blues' },
  { name: 'Coastal Breeze', hex: '#7DD3FC', category: 'Blues' },
  { name: 'Midnight Navy', hex: '#1E3A5F', category: 'Blues' },
  { name: 'Steel Blue', hex: '#4682B4', category: 'Blues' },

  // Greens
  { name: 'Forest Pine', hex: '#15803D', category: 'Greens' },
  { name: 'Sage Garden', hex: '#86EFAC', category: 'Greens' },
  { name: 'Olive Branch', hex: '#65A30D', category: 'Greens' },
  { name: 'Mint Fresh', hex: '#34D399', category: 'Greens' },
  { name: 'Emerald', hex: '#059669', category: 'Greens' },

  // Neutrals
  { name: 'Warm Ivory', hex: '#FEF3C7', category: 'Neutrals' },
  { name: 'Classic Grey', hex: '#9CA3AF', category: 'Neutrals' },
  { name: 'Linen White', hex: '#F5F5F0', category: 'Neutrals' },
  { name: 'Charcoal', hex: '#374151', category: 'Neutrals' },
  { name: 'Sandstone', hex: '#D4A574', category: 'Neutrals' },

  // Purples & Pinks
  { name: 'Lavender Mist', hex: '#C4B5FD', category: 'Purples' },
  { name: 'Plum Velvet', hex: '#7E22CE', category: 'Purples' },
  { name: 'Fuchsia Pop', hex: '#D946EF', category: 'Purples' },
  { name: 'Orchid Bloom', hex: '#A855F7', category: 'Purples' },
  { name: 'Mauve Rose', hex: '#C084FC', category: 'Purples' },
];

const categories = ['All', 'Reds', 'Warm', 'Blues', 'Greens', 'Neutrals', 'Purples'];

export default function ColorShades() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [hoveredColor, setHoveredColor] = useState<string | null>(null);
  const [copiedColor, setCopiedColor] = useState<string | null>(null);
  const { ref, isVisible } = useScrollAnimation();

  const copyToClipboard = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedColor(hex);
      setTimeout(() => setCopiedColor(null), 1500);
    } catch {
      // Fallback for older browsers
      const textarea = document.createElement('textarea');
      textarea.value = hex;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedColor(hex);
      setTimeout(() => setCopiedColor(null), 1500);
    }
  };

  const filtered = activeCategory === 'All'
    ? colorShades
    : colorShades.filter(c => c.category === activeCategory);

  return (
    <section id="colors" className="py-24 bg-bg relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Header */}
        <div className={`text-center max-w-2xl mx-auto mb-12 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-secondary font-button font-semibold text-sm uppercase tracking-widest">
            Color Shades
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-primary mt-3 mb-4">
            Find Your Perfect
            <span className="gradient-text"> Color</span>
          </h2>
          <p className="text-text/60 font-body">
            Explore our curated palette of 30 stunning shades. From bold accents to
            subtle neutrals, find the color that speaks to you.
          </p>
        </div>

        {/* Category Filter */}
        <div className={`flex flex-wrap justify-center gap-2 mb-12 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full font-button font-semibold text-sm transition-all ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-secondary to-orange-400 text-white shadow-lg shadow-secondary/30'
                  : 'bg-white text-text/60 hover:text-primary hover:shadow-md border border-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Color Grid */}
        <div className="grid grid-cols-5 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-3 sm:gap-4">
          {filtered.map((color) => (
            <div
              key={color.hex}
              className="group relative cursor-pointer"
              onMouseEnter={() => setHoveredColor(color.hex)}
              onMouseLeave={() => setHoveredColor(null)}
            >
              <div
                className="aspect-square rounded-xl shadow-sm border-2 border-transparent group-hover:border-secondary/40 group-hover:shadow-lg group-hover:scale-110 transition-all duration-300 relative overflow-hidden cursor-pointer"
                style={{ backgroundColor: color.hex }}
                onClick={() => copyToClipboard(color.hex)}
                title={`Click to copy ${color.hex}`}
              >
                {hoveredColor === color.hex && (
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center animate-scale-in">
                    <span className="text-white font-button font-semibold text-[10px] sm:text-xs text-center px-1 leading-tight">
                      {color.name}
                    </span>
                  </div>
                )}
                {copiedColor === color.hex && (
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center animate-scale-in">
                    <Check size={20} className="text-white" />
                  </div>
                )}
              </div>
              <div className="mt-2 text-center">
                <span className="text-[10px] text-text/40 font-body hidden sm:block">{color.hex}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
