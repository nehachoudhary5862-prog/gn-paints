import { useState, FormEvent } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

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

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const { ref, isVisible } = useScrollAnimation();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 3000);
  };

  return (
    <section id="contact" className="py-24 bg-bg relative overflow-hidden">
      <div className="absolute top-0 left-0 w-80 h-80 bg-secondary/5 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Header */}
        <div className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-secondary font-button font-semibold text-sm uppercase tracking-widest">
            Contact Us
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-primary mt-3 mb-4">
            Get in
            <span className="gradient-text"> Touch</span>
          </h2>
          <p className="text-text/60 font-body">
            Have questions or need expert advice? We're here to help you
            choose the perfect paint for your project.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <div className={`lg:col-span-2 space-y-6 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
            {contactInfo.map((info) => (
              <div
                key={info.title}
                className="group flex items-start gap-4 p-5 rounded-xl bg-white shadow-sm border border-gray-100 hover:shadow-md hover:border-secondary/20 transition-all"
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

            {/* Map */}
            <div className="rounded-xl overflow-hidden shadow-sm border border-gray-100 h-48">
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
          <div className={`lg:col-span-3 transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 sm:p-10">
              <h3 className="font-heading font-bold text-2xl text-primary mb-6">Send Us a Message</h3>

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
                  rows={4}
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
    </section>
  );
}
