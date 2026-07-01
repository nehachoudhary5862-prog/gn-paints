import { useState, FormEvent } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, MessageCircle } from 'lucide-react';
import Logo from '../components/Logo';

const contactInfo = [
  {
    icon: MapPin,
    title: 'Visit Our Store',
    detail: '123 Main Market Road, Near Gurudwara Sahib, Amritsar, Punjab - 143001',
  },
  {
    icon: Phone,
    title: 'Call Us',
    detail: '+91 98765 43210\n+91 183 256 7890',
  },
  {
    icon: Mail,
    title: 'Email Us',
    detail: 'info@gurunanakpaints.com\nsales@gurunanakpaints.com',
  },
  {
    icon: Clock,
    title: 'Business Hours',
    detail: 'Mon - Sat: 9:00 AM - 8:00 PM\nSunday: 10:00 AM - 6:00 PM',
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-bg pt-20">
      {/* Hero Section */}
      <div className="relative h-[50vh] min-h-[400px] overflow-hidden">
        <img
          src="https://images.pexels.com/photos/259936/pexels-photo-259936.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Paint store"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/60 to-primary/90" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white">
            <Logo className="w-24 h-24 mx-auto mb-6" />
            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl mb-4">
              Contact <span className="text-secondary">Us</span>
            </h1>
            <p className="text-white/80 font-body text-lg max-w-2xl mx-auto px-4">
              Get in touch with our team for expert advice and premium paint solutions
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Quick Contact Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 -mt-24 relative z-10 mb-16">
          {[
            { icon: Phone, label: 'Call Us', value: '+91 98765 43210', href: 'tel:+919876543210', color: 'from-green-500 to-green-600' },
            { icon: MessageCircle, label: 'WhatsApp', value: 'Chat Now', href: 'https://wa.me/919876543210', color: 'from-[#25D366] to-[#128C7E]' },
            { icon: Mail, label: 'Email', value: 'info@gurunanakpaints.com', href: 'mailto:info@gurunanakpaints.com', color: 'from-blue-500 to-blue-600' },
            { icon: MapPin, label: 'Location', value: 'Amritsar, Punjab', href: '#map', color: 'from-red-500 to-red-600' },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.href.startsWith('http') ? '_blank' : undefined}
              rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="group bg-white rounded-2xl shadow-lg p-6 text-center hover:-translate-y-2 transition-all duration-300 border border-gray-100"
            >
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                <item.icon className="text-white" size={24} />
              </div>
              <div className="text-xs text-text/50 font-body mb-1">{item.label}</div>
              <div className="font-heading font-bold text-primary text-sm">{item.value}</div>
            </a>
          ))}
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
              <h3 className="font-heading font-bold text-2xl text-primary mb-6">Get In Touch</h3>
              <div className="space-y-5">
                {contactInfo.map((info) => (
                  <div
                    key={info.title}
                    className="group flex items-start gap-4 p-4 rounded-xl bg-bg hover:bg-secondary/5 transition-all"
                  >
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-secondary/10 to-orange-50 flex items-center justify-center flex-shrink-0 group-hover:from-secondary group-hover:to-orange-400 transition-all duration-300">
                      <info.icon className="text-secondary group-hover:text-white transition-colors duration-300" size={22} />
                    </div>
                    <div>
                      <h4 className="font-heading font-bold text-primary text-sm mb-1">{info.title}</h4>
                      <p className="text-text/60 font-body text-sm whitespace-pre-line">{info.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Map */}
            <div id="map" className="rounded-2xl overflow-hidden shadow-lg border border-gray-100 h-64">
              <iframe
                title="Store Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d54097.71137828689!2d74.84095685!3d31.633979!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39197d9187cb5eef%3A0x2bf00f7d1b5b5e6e!2sAmritsar%2C%20Punjab!5e0!3m2!1sen!2sin!4v1"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
              {/* Form Header Image */}
              <div className="relative h-40">
                <img
                  src="https://images.pexels.com/photos/2062427/pexels-photo-2062427.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Contact us"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-secondary/60" />
                <div className="absolute inset-0 flex items-center px-8">
                  <div>
                    <h3 className="font-heading font-bold text-2xl text-white mb-2">Send Us a Message</h3>
                    <p className="text-white/80 font-body text-sm">We'll get back to you within 24 hours</p>
                  </div>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="p-8 sm:p-10">
                <div className="grid sm:grid-cols-2 gap-5 mb-5">
                  <div>
                    <label className="block text-sm font-body font-medium text-text/70 mb-2">Your Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 font-body text-sm focus:outline-none focus:ring-2 focus:ring-secondary/30 focus:border-secondary transition-all"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-body font-medium text-text/70 mb-2">Email Address</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 font-body text-sm focus:outline-none focus:ring-2 focus:ring-secondary/30 focus:border-secondary transition-all"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="mb-5">
                  <label className="block text-sm font-body font-medium text-text/70 mb-2">Phone Number</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 font-body text-sm focus:outline-none focus:ring-2 focus:ring-secondary/30 focus:border-secondary transition-all"
                    placeholder="+91 98765 43210"
                  />
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-body font-medium text-text/70 mb-2">Your Message</label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 font-body text-sm focus:outline-none focus:ring-2 focus:ring-secondary/30 focus:border-secondary transition-all resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitted}
                  className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-secondary to-orange-400 text-white font-button font-semibold rounded-xl btn-glow disabled:opacity-80"
                >
                  {submitted ? (
                    <>
                      <CheckCircle size={18} />
                      Message Sent!
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Store Image Section */}
        <div className="mt-16 grid md:grid-cols-2 gap-8 items-center">
          <div className="rounded-2xl overflow-hidden shadow-lg">
            <img
              src="https://images.pexels.com/photos/1660030/pexels-photo-1660030.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Our paint store"
              className="w-full h-64 object-cover"
            />
          </div>
          <div className="rounded-2xl overflow-hidden shadow-lg">
            <img
              src="https://images.pexels.com/photos/1667589/pexels-photo-1667589.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Color selection"
              className="w-full h-64 object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
