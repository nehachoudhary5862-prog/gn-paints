import { Award, Users, Palette, Clock, Target, Heart, Star, Truck } from 'lucide-react';
import { useCounter } from '../hooks/useScrollAnimation';
import Logo from '../components/Logo';

export default function AboutPage() {
  const counter1 = useCounter(5000, 2000);
  const counter2 = useCounter(200, 1800);
  const counter3 = useCounter(15, 1500);

  return (
    <div className="min-h-screen bg-bg pt-20">
      {/* Hero Section */}
      <div className="relative h-[50vh] min-h-[400px] overflow-hidden">
        <img
          src="https://images.pexels.com/photos/2062431/pexels-photo-2062431.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Colorful paints"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/60 to-primary/90" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white">
            <Logo className="w-24 h-24 mx-auto mb-6" />
            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl mb-4">
              About <span className="text-secondary">Us</span>
            </h1>
            <p className="text-white/80 font-body text-lg max-w-2xl mx-auto px-4">
              Your trusted partner in premium paints since 2009
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left - Image Cards */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden shadow-lg transform hover:scale-105 transition-transform duration-500">
                  <img
                    src="https://images.pexels.com/photos/221027/pexels-photo-221027.jpeg?auto=compress&cs=tinysrgb&w=600"
                    alt="Paint supplies"
                    className="w-full h-48 object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-lg transform hover:scale-105 transition-transform duration-500">
                  <img
                    src="https://images.pexels.com/photos/2062431/pexels-photo-2062431.jpeg?auto=compress&cs=tinysrgb&w=600"
                    alt="Colorful paint"
                    className="w-full h-64 object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="rounded-2xl overflow-hidden shadow-lg transform hover:scale-105 transition-transform duration-500">
                  <img
                    src="https://images.pexels.com/photos/2062427/pexels-photo-2062427.jpeg?auto=compress&cs=tinysrgb&w=600"
                    alt="Interior painting"
                    className="w-full h-64 object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-lg transform hover:scale-105 transition-transform duration-500">
                  <img
                    src="https://images.pexels.com/photos/1070534/pexels-photo-1070534.jpeg?auto=compress&cs=tinysrgb&w=600"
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
          <div>
            <span className="text-secondary font-button font-semibold text-sm uppercase tracking-widest">
              Our Story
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

        {/* Values Section */}
        <div className="bg-white rounded-3xl shadow-lg p-8 sm:p-12 mb-16">
          <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-primary text-center mb-10">
            Our Core Values
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Target, title: 'Quality First', desc: 'We never compromise on the quality of our products.', color: 'from-blue-500 to-blue-600' },
              { icon: Heart, title: 'Customer Trust', desc: 'Building lasting relationships through honest service.', color: 'from-red-500 to-red-600' },
              { icon: Star, title: 'Expert Guidance', desc: 'Professional advice for every painting project.', color: 'from-amber-500 to-amber-600' },
              { icon: Truck, title: 'Timely Delivery', desc: 'Fast and reliable delivery across the region.', color: 'from-green-500 to-green-600' },
            ].map((value) => (
              <div key={value.title} className="text-center p-6 rounded-xl bg-bg hover:bg-secondary/5 transition-colors group">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${value.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                  <value.icon className="text-white" size={24} />
                </div>
                <h4 className="font-heading font-bold text-primary mb-2">{value.title}</h4>
                <p className="text-text/60 font-body text-sm">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team / Store Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-secondary font-button font-semibold text-sm uppercase tracking-widest">
              Our Store
            </span>
            <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-primary mt-3 mb-6">
              Visit Our <span className="gradient-text">Showroom</span>
            </h3>
            <p className="text-text/70 font-body leading-relaxed mb-6">
              Step into our showroom and experience the world of colors firsthand. Our
              expert staff is ready to assist you with color consultations, product demonstrations,
              and personalized recommendations for your project.
            </p>
            <ul className="space-y-3 mb-6">
              {[
                'Wide range of color samples to explore',
                'Expert color consultation services',
                'Live product demonstrations',
                'Special discounts for bulk orders',
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-text/70 font-body">
                  <div className="w-2 h-2 rounded-full bg-secondary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <img
                src="https://images.pexels.com/photos/1660030/pexels-photo-1660030.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Store interior"
                className="w-full h-48 object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <img
                src="https://images.pexels.com/photos/3184298/pexels-photo-3184298.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Color consultation"
                className="w-full h-48 object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-lg col-span-2">
              <img
                src="https://images.pexels.com/photos/1667589/pexels-photo-1667589.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Paint selection"
                className="w-full h-48 object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
