import { Award, Users, Palette, Clock } from 'lucide-react';
import { useScrollAnimation, useCounter } from '../hooks/useScrollAnimation';

export default function About() {
  const { ref: sectionRef, isVisible } = useScrollAnimation();
  const counter1 = useCounter(5000, 2000);
  const counter2 = useCounter(200, 1800);
  const counter3 = useCounter(15, 1500);

  return (
    <section id="about" className="py-24 bg-bg relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-secondary/5 rounded-full -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-56 h-56 bg-accent/5 rounded-full translate-y-1/3 -translate-x-1/4" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={sectionRef}>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Image Cards */}
          <div className={`relative transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden shadow-lg transform hover:scale-105 transition-transform duration-500">
                  <img
                    src="https://images.pexels.com/photos/221027/pexels-photo-221027.jpeg?auto=compress&cs=tinysrgb&w=400"
                    alt="Paint supplies"
                    className="w-full h-48 object-cover"
                    onError={(e) => {
                      const target = e.currentTarget;
                      target.style.display = 'none';
                      target.parentElement?.classList.add('flex', 'items-center', 'justify-center', 'bg-gray-100');
                      const icon = document.createElement('div');
                      icon.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" stroke-width="1.5"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="m8.5 9.5 2 2 3-3"/></svg>';
                      target.parentElement?.appendChild(icon.firstChild!);
                    }}
                  />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-lg transform hover:scale-105 transition-transform duration-500">
                  <img
                    src="https://images.pexels.com/photos/2062431/pexels-photo-2062431.jpeg?auto=compress&cs=tinysrgb&w=400"
                    alt="Colorful paint"
                    className="w-full h-64 object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="rounded-2xl overflow-hidden shadow-lg transform hover:scale-105 transition-transform duration-500">
                  <img
                    src="https://images.pexels.com/photos/2062427/pexels-photo-2062427.jpeg?auto=compress&cs=tinysrgb&w=400"
                    alt="Interior painting"
                    className="w-full h-64 object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-lg transform hover:scale-105 transition-transform duration-500">
                  <img
                    src="https://images.pexels.com/photos/1070534/pexels-photo-1070534.jpeg?auto=compress&cs=tinysrgb&w=400"
                    alt="Paint brushes"
                    className="w-full h-48 object-cover"
                  />
                </div>
              </div>
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-xl p-4 animate-bounce-soft">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-secondary to-orange-400 rounded-xl flex items-center justify-center">
                  <Award className="text-white" size={24} />
                </div>
                <div>
                  <div className="font-heading font-bold text-primary text-lg">Certified</div>
                  <div className="text-xs text-text/60 font-body">Quality Products</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div className={`transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
            <span className="text-secondary font-button font-semibold text-sm uppercase tracking-widest">
              About Us
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-primary mt-3 mb-6 leading-tight">
              Your Trusted Partner in
              <span className="gradient-text"> Premium Paints</span>
            </h2>
            <p className="text-text/70 font-body leading-relaxed mb-6">
              Guru Nanak Paint Store has been the go-to destination for premium paints
              and coatings for over 15 years. We bring you the finest selection of interior
              and exterior paints from top brands, ensuring every wall tells a story of
              quality and elegance.
            </p>
            <p className="text-text/70 font-body leading-relaxed mb-8">
              Our team of color experts provides personalized guidance to help you choose
              the perfect shades for your home or commercial space. From selection to
              delivery, we make the painting experience seamless and enjoyable.
            </p>

            {/* Counters */}
            <div className="grid grid-cols-3 gap-6" ref={counter1.ref}>
              <div className="text-center p-4 rounded-xl bg-white shadow-sm border border-gray-100">
                <Users className="mx-auto mb-2 text-secondary" size={24} />
                <div className="font-heading font-extrabold text-2xl sm:text-3xl text-primary">
                  {counter1.count}+
                </div>
                <div className="text-xs text-text/50 font-body">Happy Customers</div>
              </div>
              <div className="text-center p-4 rounded-xl bg-white shadow-sm border border-gray-100">
                <Palette className="mx-auto mb-2 text-secondary" size={24} />
                <div className="font-heading font-extrabold text-2xl sm:text-3xl text-primary">
                  {counter2.count}+
                </div>
                <div className="text-xs text-text/50 font-body">Products</div>
              </div>
              <div className="text-center p-4 rounded-xl bg-white shadow-sm border border-gray-100">
                <Clock className="mx-auto mb-2 text-secondary" size={24} />
                <div className="font-heading font-extrabold text-2xl sm:text-3xl text-primary">
                  {counter3.count}+
                </div>
                <div className="text-xs text-text/50 font-body">Years Exp.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
