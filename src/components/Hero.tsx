import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';

const colors = ['#F97316', '#38BDF8', '#EF4444', '#22C55E', '#A855F7', '#EAB308', '#EC4899', '#06B6D4'];

interface Particle {
  id: number;
  color: string;
  size: number;
  left: number;
  top: number;
  delay: number;
  duration: number;
}

export default function Hero() {
  const [loaded, setLoaded] = useState(false);
  const [particles] = useState<Particle[]>(() =>
    Array.from({ length: 20 }, (_, i) => ({
      id: i,
      color: colors[i % colors.length],
      size: 8 + Math.random() * 24,
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: Math.random() * 4,
      duration: 5 + Math.random() * 6,
    }))
  );

  useEffect(() => {
    setLoaded(true);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-primary">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/2062431/pexels-photo-2062431.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt=""
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary/70" />
      </div>

      {/* Animated gradient background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-secondary/20 rounded-full blur-[120px] animate-pulse-soft" />
        <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-accent/15 rounded-full blur-[100px] animate-pulse-soft" style={{ animationDelay: '1.5s' }} />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-orange-400/10 rounded-full blur-[80px] animate-float" />
      </div>

      {/* Floating particles */}
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle opacity-20"
          style={{
            backgroundColor: p.color,
            width: p.size,
            height: p.size,
            left: `${p.left}%`,
            top: `${p.top}%`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        />
      ))}

      {/* Paint splash SVG decorations */}
      <svg className="absolute bottom-0 left-0 w-full h-40 text-bg" viewBox="0 0 1440 160" preserveAspectRatio="none">
        <path
          fill="currentColor"
          d="M0,64 C120,120 240,20 360,80 C480,140 600,40 720,96 C840,152 960,48 1080,96 C1200,144 1320,64 1440,96 L1440,160 L0,160 Z"
        />
      </svg>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-xl">
            {/* Badge */}
            <div
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 text-white/90 text-sm font-body mb-8 transition-all duration-700 ${
                loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
              Transforming Spaces with Premium Colors
            </div>

            {/* Headline */}
            <h1
              className={`font-heading font-extrabold text-4xl sm:text-5xl md:text-6xl text-white leading-tight mb-6 transition-all duration-700 delay-200 ${
                loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              Bring Your
              <span className="gradient-text"> Walls </span>
              to Life
            </h1>

            {/* Description */}
            <p
              className={`text-lg sm:text-xl text-white/70 font-body leading-relaxed mb-10 transition-all duration-700 delay-400 ${
                loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              Discover premium interior & exterior paints, expert color guidance,
              and everything you need to create stunning spaces.
            </p>

            {/* CTA Buttons */}
            <div
              className={`flex flex-wrap gap-4 transition-all duration-700 delay-500 ${
                loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <button
                onClick={() => scrollTo('products')}
                className="group flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-secondary to-orange-400 text-white font-button font-semibold rounded-full btn-glow"
              >
                Explore Products
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </button>
              <Link
                to="/contact"
                className="group flex items-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-sm text-white border border-white/20 font-button font-semibold rounded-full hover:bg-white/20 transition-all"
              >
                <Phone size={18} />
                Contact Us
              </Link>
            </div>

            {/* Stats */}
            <div
              className={`flex flex-wrap gap-8 sm:gap-12 mt-16 transition-all duration-700 delay-700 ${
                loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              {[
                { value: '5000+', label: 'Happy Customers' },
                { value: '200+', label: 'Paint Products' },
                { value: '15+', label: 'Years Experience' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl sm:text-3xl font-heading font-extrabold text-white">
                    {stat.value}
                  </div>
                  <div className="text-sm text-white/50 font-body">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Hero Image Grid */}
          <div
            className={`hidden lg:grid grid-cols-2 gap-4 transition-all duration-700 delay-300 ${
              loaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <div className="space-y-4">
              <div className="rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-500">
                <img
                  src="https://images.pexels.com/photos/207924/pexels-photo-207924.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Colorful walls"
                  className="w-full h-40 object-cover"
                />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-500">
                <img
                  src="https://images.pexels.com/photos/2062427/pexels-photo-2062427.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Interior painting"
                  className="w-full h-56 object-cover"
                />
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-500">
                <img
                  src="https://images.pexels.com/photos/221027/pexels-photo-221027.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Paint supplies"
                  className="w-full h-56 object-cover"
                />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-500">
                <img
                  src="https://images.pexels.com/photos/1070534/pexels-photo-1070534.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Paint brushes"
                  className="w-full h-40 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
