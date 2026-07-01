import { useState } from 'react';
import { Droplets, Home, Shield, Paintbrush, TreePine, Waves, X, ChevronRight, Phone } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface Product {
  icon: React.ElementType;
  title: string;
  description: string;
  color: string;
  image: string;
  details: {
    coverage: string;
    finish: string;
    durability: string;
    priceRange: string;
    bestFor: string[];
  };
}

const products: Product[] = [
  {
    icon: Home,
    title: 'Interior Paints',
    description: 'Premium wall paints for beautiful indoor spaces with low VOC and rich finishes.',
    color: 'from-blue-500 to-blue-600',
    image: 'https://images.pexels.com/photos/2062431/pexels-photo-2062431.jpeg?auto=compress&cs=tinysrgb&w=400',
    details: {
      coverage: '140-160 sq ft per litre',
      finish: 'Matt / Satin / Gloss',
      durability: '5-7 years',
      priceRange: '₹250 - ₹450 per litre',
      bestFor: ['Living Rooms', 'Bedrooms', 'Offices'],
    },
  },
  {
    icon: TreePine,
    title: 'Exterior Paints',
    description: 'Weather-resistant paints that protect and beautify your building exteriors.',
    color: 'from-green-500 to-green-600',
    image: 'https://images.pexels.com/photos/259936/pexels-photo-259936.jpeg?auto=compress&cs=tinysrgb&w=400',
    details: {
      coverage: '120-140 sq ft per litre',
      finish: 'Textured / Smooth',
      durability: '7-10 years',
      priceRange: '₹300 - ₹550 per litre',
      bestFor: ['External Walls', 'Boundary Walls', 'Facades'],
    },
  },
  {
    icon: Shield,
    title: 'Primers',
    description: 'High-adhesion primers that ensure lasting paint performance on any surface.',
    color: 'from-amber-500 to-amber-600',
    image: 'https://images.pexels.com/photos/1407305/pexels-photo-1407305.jpeg?auto=compress&cs=tinysrgb&w=400',
    details: {
      coverage: '180-200 sq ft per litre',
      finish: 'Smooth Base',
      durability: 'Base coat',
      priceRange: '₹150 - ₹280 per litre',
      bestFor: ['New Walls', 'Repainting', 'Wood & Metal'],
    },
  },
  {
    icon: Paintbrush,
    title: 'Putty & Fillers',
    description: 'Smooth-finish putty for flawless walls before painting.',
    color: 'from-slate-500 to-slate-600',
    image: 'https://images.pexels.com/photos/1248583/pexels-photo-1248583.jpeg?auto=compress&cs=tinysrgb&w=400',
    details: {
      coverage: '25-30 sq ft per kg',
      finish: 'Ultra Smooth',
      durability: 'Long lasting base',
      priceRange: '₹80 - ₹150 per kg',
      bestFor: ['Wall Preparation', 'Crack Filling', 'Smooth Finish'],
    },
  },
  {
    icon: Droplets,
    title: 'Wood Finishes',
    description: 'Premium wood stains, varnishes, and polish for elegant wood surfaces.',
    color: 'from-orange-500 to-orange-600',
    image: 'https://images.pexels.com/photos/1095814/pexels-photo-1095814.jpeg?auto=compress&cs=tinysrgb&w=400',
    details: {
      coverage: '80-100 sq ft per litre',
      finish: 'Gloss / Satin / Matt',
      durability: '5-8 years',
      priceRange: '₹350 - ₹600 per litre',
      bestFor: ['Doors', 'Furniture', 'Cabinets'],
    },
  },
  {
    icon: Waves,
    title: 'Waterproof Coatings',
    description: 'Advanced waterproofing solutions for roofs, bathrooms, and wet areas.',
    color: 'from-cyan-500 to-cyan-600',
    image: 'https://images.pexels.com/photos/209299/pexels-photo-209299.jpeg?auto=compress&cs=tinysrgb&w=400',
    details: {
      coverage: '30-40 sq ft per kg',
      finish: 'Protective Membrane',
      durability: '10+ years',
      priceRange: '₹200 - ₹400 per kg',
      bestFor: ['Terrace', 'Bathroom', 'Basement'],
    },
  },
];

export default function Products() {
  const { ref, isVisible } = useScrollAnimation();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const openModal = (product: Product) => setSelectedProduct(product);
  const closeModal = () => setSelectedProduct(null);
  const scrollToContact = () => {
    closeModal();
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="products" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Header */}
        <div className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-secondary font-button font-semibold text-sm uppercase tracking-widest">
            Our Products
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-primary mt-3 mb-4">
            Premium Paint
            <span className="gradient-text"> Solutions</span>
          </h2>
          <p className="text-text/60 font-body">
            From interior elegance to exterior durability, we offer a complete range
            of paint products for every project.
          </p>
        </div>

        {/* Product Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div
              key={product.title}
              className={`group relative bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className={`absolute top-4 left-4 w-10 h-10 rounded-xl bg-gradient-to-br ${product.color} flex items-center justify-center shadow-lg`}>
                  <product.icon className="text-white" size={20} />
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-heading font-bold text-xl text-primary mb-2 group-hover:text-secondary transition-colors">
                  {product.title}
                </h3>
                <p className="text-text/60 font-body text-sm leading-relaxed">
                  {product.description}
                </p>
                <button
                  onClick={() => openModal(product)}
                  className="mt-4 flex items-center gap-2 text-secondary font-button font-semibold text-sm group-hover:gap-3 transition-all cursor-pointer"
                >
                  Learn More
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" onClick={closeModal}>
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
          <div
            className="relative bg-white rounded-3xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Image */}
            <div className="relative h-48 overflow-hidden rounded-t-3xl">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-colors"
              >
                <X size={20} />
              </button>
              <div className="absolute bottom-4 left-6">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${selectedProduct.color} flex items-center justify-center shadow-lg mb-2`}>
                  <selectedProduct.icon className="text-white" size={24} />
                </div>
                <h3 className="font-heading font-bold text-2xl text-white">{selectedProduct.title}</h3>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 space-y-5">
              <p className="text-text/70 font-body leading-relaxed">{selectedProduct.description}</p>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-bg border border-gray-100">
                  <div className="text-xs text-text/50 font-body mb-1">Coverage</div>
                  <div className="font-heading font-bold text-primary text-sm">{selectedProduct.details.coverage}</div>
                </div>
                <div className="p-4 rounded-xl bg-bg border border-gray-100">
                  <div className="text-xs text-text/50 font-body mb-1">Finish</div>
                  <div className="font-heading font-bold text-primary text-sm">{selectedProduct.details.finish}</div>
                </div>
                <div className="p-4 rounded-xl bg-bg border border-gray-100">
                  <div className="text-xs text-text/50 font-body mb-1">Durability</div>
                  <div className="font-heading font-bold text-primary text-sm">{selectedProduct.details.durability}</div>
                </div>
                <div className="p-4 rounded-xl bg-bg border border-gray-100">
                  <div className="text-xs text-text/50 font-body mb-1">Price Range</div>
                  <div className="font-heading font-bold text-secondary text-sm">{selectedProduct.details.priceRange}</div>
                </div>
              </div>

              <div>
                <div className="text-sm font-body font-medium text-text/70 mb-2">Best For</div>
                <div className="flex flex-wrap gap-2">
                  {selectedProduct.details.bestFor.map((item) => (
                    <span key={item} className="px-3 py-1.5 rounded-full bg-secondary/10 text-secondary font-body text-xs font-medium">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <button
                onClick={scrollToContact}
                className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-secondary to-orange-400 text-white font-button font-semibold rounded-xl btn-glow"
              >
                <Phone size={18} />
                Get a Quote
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
