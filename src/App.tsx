import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Products from './components/Products';
import ColorShades from './components/ColorShades';
import Features from './components/Features';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Statistics from './components/Statistics';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Logo from './components/Logo';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

function Loader() {
  return (
    <div className="page-loader" id="page-loader">
      <div className="flex flex-col items-center gap-6">
        <Logo className="w-20 h-20 animate-bounce-soft" />
        <div className="flex gap-2">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-3 h-3 rounded-full bg-secondary animate-bounce-soft"
              style={{ animationDelay: `${i * 0.2}s` }}
            />
          ))}
        </div>
        <p className="text-white/50 font-body text-sm tracking-widest uppercase">
          Loading...
        </p>
      </div>
    </div>
  );
}

function HomePage() {
  return (
    <main>
      <Hero />
      <About />
      <Products />
      <ColorShades />
      <Features />
      <Gallery />
      <Testimonials />
      <Statistics />
      <Contact />
    </main>
  );
}

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <BrowserRouter>
      <>
        {loading && <Loader />}
        <div className={`transition-opacity duration-500 ${loading ? 'opacity-0' : 'opacity-100'}`}>
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/products" element={<Products />} />
          </Routes>
          <Footer />

          {/* WhatsApp Floating Button */}
          <a
            href="https://wa.me/919876543210?text=Hi%20Guru%20Nanak%20Paint%20Store%2C%20I%20would%20like%20to%20inquire%20about%20your%20products."
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300 animate-bounce-soft"
            aria-label="Chat on WhatsApp"
          >
            <MessageCircle size={28} className="text-white" />
          </a>
        </div>
      </>
    </BrowserRouter>
  );
}

export default App;
