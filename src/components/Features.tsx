import { Gem, ShieldCheck, BadgeDollarSign, Palette, Truck, Headphones } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const features = [
  {
    icon: Gem,
    title: 'Premium Quality',
    description: 'Only top-tier brands and certified products that deliver lasting results.',
    gradient: 'from-amber-400 to-orange-500',
  },
  {
    icon: ShieldCheck,
    title: 'Trusted Products',
    description: 'Every product tested and proven by thousands of satisfied customers.',
    gradient: 'from-blue-400 to-indigo-500',
  },
  {
    icon: BadgeDollarSign,
    title: 'Affordable Prices',
    description: 'Best value for premium paints with competitive pricing and offers.',
    gradient: 'from-green-400 to-emerald-500',
  },
  {
    icon: Palette,
    title: 'Expert Guidance',
    description: 'Professional color consultation to help you choose the perfect shade.',
    gradient: 'from-pink-400 to-rose-500',
  },
  {
    icon: Truck,
    title: 'Fast Delivery',
    description: 'Quick and reliable delivery right to your doorstep when you need it.',
    gradient: 'from-cyan-400 to-teal-500',
  },
  {
    icon: Headphones,
    title: 'Customer Support',
    description: 'Dedicated support team ready to assist with any queries or concerns.',
    gradient: 'from-violet-400 to-purple-500',
  },
];

export default function Features() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-24 bg-primary relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-accent/5 rounded-full blur-[80px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
        {/* Header */}
        <div className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-secondary font-button font-semibold text-sm uppercase tracking-widest">
            Why Choose Us
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white mt-3 mb-4">
            Features That
            <span className="text-secondary"> Set Us Apart</span>
          </h2>
          <p className="text-white/50 font-body">
            We go beyond selling paints — we deliver an experience built on quality,
            trust, and customer satisfaction.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`group p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-secondary/40 hover:bg-white/10 transition-all duration-500 hover:-translate-y-1 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                <feature.icon className="text-white" size={24} />
              </div>
              <h3 className="font-heading font-bold text-xl text-white mb-3 group-hover:text-secondary transition-colors">
                {feature.title}
              </h3>
              <p className="text-white/50 font-body text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
