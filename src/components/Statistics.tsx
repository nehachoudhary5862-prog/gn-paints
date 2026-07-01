import { Smile, Package, Briefcase, MapPin } from 'lucide-react';
import { useScrollAnimation, useCounter } from '../hooks/useScrollAnimation';

const stats = [
  { icon: Smile, label: 'Happy Customers', end: 5000, suffix: '+' },
  { icon: Package, label: 'Products Available', end: 200, suffix: '+' },
  { icon: Briefcase, label: 'Projects Completed', end: 3500, suffix: '+' },
  { icon: MapPin, label: 'Cities Served', end: 25, suffix: '+' },
];

export default function Statistics() {
  const { ref, isVisible } = useScrollAnimation();
  const counters = stats.map((s) => useCounter(s.end, 2000));

  return (
    <section className="py-20 bg-gradient-to-r from-primary via-slate-900 to-primary relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%221%22%20fill%3D%22rgba(255%2C255%2C255%2C0.03)%22%2F%3E%3C%2Fsvg%3E')]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`text-center group transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
              ref={counters[index].ref}
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-white/10 flex items-center justify-center group-hover:bg-secondary/20 transition-colors duration-300">
                <stat.icon className="text-secondary" size={28} />
              </div>
              <div className="font-heading font-extrabold text-3xl sm:text-4xl text-white mb-2">
                {counters[index].count}{stat.suffix}
              </div>
              <div className="text-white/50 font-body text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
