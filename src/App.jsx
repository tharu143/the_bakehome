import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Heart, Sparkles, MapPin } from 'lucide-react';
import { InstagramIcon, WhatsAppIcon } from './components/Icons';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import FAQ from './pages/FAQ';
import Terms from './pages/Terms';
import Privacy from './pages/Privacy';
import OrderForm from './pages/OrderForm';
import AdminDashboard from './pages/AdminDashboard';

export default function App() {
  const [page, setPage] = useState('home'); // home, about, services, gallery, contact, faq, terms, privacy
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    // Hash Routing Handler
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      const validPages = ['home', 'about', 'services', 'gallery', 'contact', 'faq', 'terms', 'privacy', 'order', 'admin'];
      if (validPages.includes(hash)) {
        setPage(hash);
      } else {
        setPage('home');
      }
      window.scrollTo(0, 0);
    };

    window.addEventListener('hashchange', handleHashChange);
    // Initial check
    if (window.location.hash) {
      handleHashChange();
    }

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Update hash when page state changes programmatically
  const navigateTo = (newPage) => {
    window.location.hash = `#${newPage}`;
    setPage(newPage);
    setMobileMenuOpen(false);
  };

  const renderActivePage = () => {
    switch (page) {
      case 'home':
        return <Home setPage={navigateTo} setSelectedProduct={setSelectedProduct} />;
      case 'about':
        return <About />;
      case 'services':
        return <Services setPage={navigateTo} />;
      case 'gallery':
        return <Gallery setPage={navigateTo} setSelectedProduct={setSelectedProduct} />;
      case 'contact':
        return <Contact />;
      case 'faq':
        return <FAQ />;
      case 'terms':
        return <Terms />;
      case 'privacy':
        return <Privacy />;
      case 'order':
        return <OrderForm setPage={navigateTo} selectedProduct={selectedProduct} />;
      case 'admin':
        return <AdminDashboard setPage={navigateTo} />;
      default:
        return <Home setPage={navigateTo} setSelectedProduct={setSelectedProduct} />;
    }
  };

  const navLinks = [
    { label: 'Home', value: 'home' },
    { label: 'Services', value: 'services' },
    { label: 'Gallery', value: 'gallery' },
    { label: 'About Us', value: 'about' },
    { label: 'FAQ', value: 'faq' },
    { label: 'Contact', value: 'contact' },
    { label: 'Admin', value: 'admin' }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-bakery-cream">
      
      {/* Floating Glass Navbar */}
      <header className="glass-header sticky top-0 w-full shadow-sm z-50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* Logo and Brand Name */}
            <div 
              onClick={() => navigateTo('home')} 
              className="flex items-center gap-3 cursor-pointer group"
            >
              <img 
                src="/logo.png" 
                alt="The Bake Home Logo" 
                className="w-12 h-12 rounded-full border border-bakery-pink/20 object-cover shadow-sm group-hover:scale-105 transition-transform duration-300" 
              />
              <div>
                <span className="text-2xl font-bold font-serif tracking-tight text-bakery-chocolate group-hover:text-primary-600 transition-colors">
                  The Bake Home
                </span>
                <span className="block text-[10px] text-gray-400 font-bold uppercase tracking-wider -mt-0.5">
                  The original slice
                </span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-6">
              {navLinks.map((link) => (
                <button
                  key={link.value}
                  onClick={() => navigateTo(link.value)}
                  className={`text-sm font-semibold transition-all duration-300 py-1 ${
                    page === link.value 
                      ? 'text-primary-600 border-b-2 border-primary-600' 
                      : 'text-bakery-dark/80 hover:text-primary-600'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </nav>

            {/* Desktop CTAs */}
            <div className="hidden lg:flex items-center gap-4">
              <a 
                href="https://wa.me/971504676263?text=Hello%20The%20Bake%20Home,%20I'd%20like%20to%20place%20an%20order." 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center gap-1.5 text-xs text-gray-500 font-semibold hover:text-emerald-600 transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-emerald-500" />
                WhatsApp Order
              </a>
              <button 
                onClick={() => navigateTo('order')}
                className="btn-primary py-2 px-5 text-sm"
              >
                Order Now
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden flex items-center gap-3">
              <a
                href="https://wa.me/971504676263?text=Hello%20The%20Bake%20Home"
                target="_blank"
                rel="noreferrer"
                className="p-2 bg-emerald-50 text-emerald-600 rounded-full"
              >
                <WhatsAppIcon className="w-5 h-5" />
              </a>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-bakery-dark hover:bg-bakery-softpink/20 rounded-xl transition-colors"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-bakery-pink/10 bg-white/95 backdrop-blur-md animate-fade-in absolute w-full shadow-lg">
            <div className="px-4 pt-3 pb-6 space-y-2">
              {navLinks.map((link) => (
                <button
                  key={link.value}
                  onClick={() => navigateTo(link.value)}
                  className={`block w-full text-left px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
                    page === link.value
                      ? 'bg-primary-50 text-primary-600'
                      : 'text-bakery-dark hover:bg-bakery-softpink/10'
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <div className="border-t border-bakery-pink/15 pt-4 mt-2 flex flex-col gap-3 px-2">
                <a 
                  href="https://wa.me/971504676263?text=Hello%20The%20Bake%20Home"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded-xl font-bold text-sm transition-colors"
                >
                  <WhatsAppIcon className="w-5 h-5 text-emerald-500" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content Area */}
      <main className="flex-grow">
        {renderActivePage()}
      </main>

      {/* Premium Footer */}
      <footer className="bg-bakery-chocolate text-white border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            
            {/* Brand Intro Column */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <img src="/logo.png" alt="The Bake Home Logo" className="w-12 h-12 rounded-full border border-white/10" />
                <h3 className="text-2xl font-bold font-serif text-white">The Bake Home</h3>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed pr-4">
                A home-based bakery in Sharjah specializing in handcrafted custom cakes, decadent brownies, and premium desserts. Made-to-order for your special occasions.
              </p>
              <div className="flex gap-4 pt-2">
                <a href="https://instagram.com/the_bakehome.ae" target="_blank" rel="noreferrer" className="p-2.5 bg-white/5 rounded-full hover:bg-primary-600 hover:text-white transition-all hover:-translate-y-1">
                  <InstagramIcon className="w-5 h-5" />
                </a>
                <a href="https://wa.me/971504676263" target="_blank" rel="noreferrer" className="p-2.5 bg-white/5 rounded-full hover:bg-emerald-600 hover:text-white transition-all hover:-translate-y-1">
                  <WhatsAppIcon className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Quick Links Column */}
            <div className="space-y-4">
              <h4 className="font-bold text-sm uppercase tracking-widest text-primary-400">Company</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                {navLinks.map((link) => (
                  <li key={link.value}>
                    <button 
                      onClick={() => navigateTo(link.value)} 
                      className="hover:text-primary-400 transition-colors"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Gallery/Menu Links */}
            <div className="space-y-4">
              <h4 className="font-bold text-sm uppercase tracking-widest text-primary-400">Menu Highlights</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li><button onClick={() => navigateTo('gallery')} className="hover:text-primary-400 transition-colors">Birthday Cakes</button></li>
                <li><button onClick={() => navigateTo('gallery')} className="hover:text-primary-400 transition-colors">Kids Theme Cakes</button></li>
                <li><button onClick={() => navigateTo('gallery')} className="hover:text-primary-400 transition-colors">Vintage Cakes</button></li>
                <li><button onClick={() => navigateTo('gallery')} className="hover:text-primary-400 transition-colors">Brownie Boxes</button></li>
                <li><button onClick={() => navigateTo('gallery')} className="hover:text-primary-400 transition-colors">Dessert Cups</button></li>
              </ul>
            </div>

            {/* Contact Details */}
            <div className="space-y-4">
              <h4 className="font-bold text-sm uppercase tracking-widest text-primary-400">Contact Us</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="block text-gray-300">Ajman | Sharjah | Dubai</strong>
                    Delivery available across UAE
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <WhatsAppIcon className="w-5 h-5 text-emerald-400 shrink-0" />
                  <a href="https://wa.me/971504676263" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">WhatsApp Order</a>
                </li>
                <li className="flex items-center gap-3">
                  <InstagramIcon className="w-5 h-5 text-primary-400 shrink-0" />
                  <a href="https://instagram.com/the_bakehome.ae" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">@the_bakehome.ae</a>
                </li>
              </ul>
            </div>

          </div>

          {/* Bottom Legal Footer */}
          <div className="border-t border-white/10 mt-16 pt-8 flex flex-col md:flex-row md:justify-between items-center text-xs text-gray-500 gap-4">
            <p>© {new Date().getFullYear()} The Bake Home. All rights reserved.</p>
            <div className="flex gap-4">
              <button onClick={() => navigateTo('admin')} className="hover:text-white transition-colors">Admin Login</button>
              <span>•</span>
              <button onClick={() => navigateTo('privacy')} className="hover:text-white transition-colors">Privacy Policy</button>
              <span>•</span>
              <button onClick={() => navigateTo('terms')} className="hover:text-white transition-colors">Terms & Conditions</button>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
