import React from 'react';
import { Sparkles, Heart, Clock, Award, Star, ArrowRight } from 'lucide-react';
import { InstagramIcon, WhatsAppIcon } from '../components/Icons';
import { products, testimonials } from '../data/products';

export default function Home({ setPage, setSelectedProduct }) {
  // Show first 4 products as best sellers
  const bestSellers = [
    products.find(p => p.id === "cake-1"),
    products.find(p => p.id === "cake-2"),
    products.find(p => p.id === "brownie-1"),
    products.find(p => p.id === "cake-4")
  ].filter(Boolean);

  const handleOrderProduct = (product) => {
    setSelectedProduct(product);
    setPage('order');
    window.scrollTo(0, 0);
  };

  const instaPosts = [
    { id: 1, img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=400" },
    { id: 2, img: "https://images.unsplash.com/photo-1616260841546-742f1b8c6bc3?auto=format&fit=crop&q=80&w=400" },
    { id: 3, img: "https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&q=80&w=400" },
    { id: 4, img: "https://images.unsplash.com/photo-1564355808539-22fda35bed7e?auto=format&fit=crop&q=80&w=400" },
    { id: 5, img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=400" },
    { id: 6, img: "https://images.unsplash.com/photo-1548907040-4d42b52125ca?auto=format&fit=crop&q=80&w=400" }
  ];

  return (
    <div className="space-y-20 pb-16 animate-fade-in">
      {/* Hero Banner Section */}
      <section className="relative overflow-hidden min-h-[85vh] flex items-center bg-gradient-to-br from-bakery-softpink via-bakery-cream to-white pt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Hero Left Content */}
            <div className="space-y-8 text-center lg:text-left z-10">
              <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-primary-100 text-primary-700 font-semibold text-xs tracking-wider uppercase animate-pulse">
                <Sparkles className="w-3.5 h-3.5 mr-1" />
                Pure Homemade Goodness
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-bakery-chocolate leading-tight">
                Freshly Baked <br />
                <span className="text-primary-600 italic font-serif">With Love</span>
              </h1>
              <p className="text-lg text-gray-600 max-w-lg mx-auto lg:mx-0">
                Custom Cakes • Brownies • Desserts <br/>
                Made-to-order for birthdays, anniversaries, weddings, and all special occasions across the UAE.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <a 
                  href="https://wa.me/971504676263?text=Hello%20The%20Bake%20Home!"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary flex items-center justify-center gap-2 group"
                >
                  <WhatsAppIcon className="w-5 h-5 text-white" />
                  Order on WhatsApp 
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>
                <button 
                  onClick={() => { setPage('gallery'); window.scrollTo(0, 0); }}
                  className="btn-secondary"
                >
                  View Gallery
                </button>
              </div>
            </div>

            {/* Hero Right Image */}
            <div className="relative flex justify-center items-center">
              <div className="absolute inset-0 bg-gradient-to-tr from-bakery-pink/20 to-transparent rounded-full filter blur-3xl w-72 h-72 mx-auto"></div>
              <div className="relative animate-float max-w-md w-full">
                <div className="bg-white p-4 rounded-3xl shadow-premium border border-bakery-pink/10 transform rotate-2">
                  <img 
                    src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=600" 
                    alt="Signature Premium Cake" 
                    className="rounded-2xl object-cover w-full h-[350px]"
                  />
                  <div className="absolute -bottom-4 -left-4 bg-white px-4 py-3 rounded-2xl shadow-lg border border-bakery-pink/10 flex items-center gap-2">
                    <Heart className="w-5 h-5 text-primary-500 fill-primary-500" />
                    <div>
                      <p className="text-xs text-gray-500 font-medium">Bestseller</p>
                      <p className="text-sm font-bold text-bakery-chocolate">Choco Truffle</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Bakery Introduction */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://images.unsplash.com/photo-1564355808539-22fda35bed7e?auto=format&fit=crop&q=80&w=400" 
                alt="Baking Brownies" 
                className="rounded-2xl shadow-md w-full h-48 object-cover transform -rotate-1"
              />
              <img 
                src="https://images.unsplash.com/photo-1550617931-e17a7b70dce2?auto=format&fit=crop&q=80&w=400" 
                alt="Cupcakes Preparation" 
                className="rounded-2xl shadow-md w-full h-48 object-cover translate-y-6 transform rotate-2"
              />
            </div>
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl sm:text-4xl font-bold text-bakery-chocolate leading-tight">
              Baking Sweet Memories in Sharjah & UAE
            </h2>
            <p className="text-gray-600 leading-relaxed text-lg">
              At <strong>The Bake Home</strong>, we believe every celebration deserves a centerpiece that is both beautiful and delicious. As a premium home-based bakery, we pour our heart and soul into every batter, frosting, and design.
            </p>
            <p className="text-gray-600 leading-relaxed text-lg">
              From our fudgy decadent brownies to complex multi-tiered theme cakes, all our baked treats are crafted using premium quality ingredients and no preservatives.
            </p>
            <button 
              onClick={() => { setPage('about'); window.scrollTo(0, 0); }}
              className="inline-flex items-center text-primary-600 hover:text-primary-700 font-bold gap-1 mt-2 text-lg"
            >
              Read our full story <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Featured Products / Best Sellers */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl font-bold text-bakery-chocolate">Our Best Sellers</h2>
          <p className="text-gray-500">A handpicked selection of our most loved cakes and brownies. Handcrafted to absolute perfection.</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {bestSellers.map((product) => (
            <div key={product.id} className="glass-card overflow-hidden group hover:shadow-premium-hover transition-all duration-300">
              <div className="relative overflow-hidden h-60 bg-gray-100">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-primary-600 text-xs font-bold px-3 py-1 rounded-full border border-primary-100 shadow-sm">
                  {product.category}
                </span>
              </div>
              <div className="p-6 space-y-4 flex flex-col justify-between h-56">
                <div>
                  <h3 className="text-lg font-bold text-bakery-chocolate group-hover:text-primary-600 transition-colors line-clamp-1">
                    {product.name}
                  </h3>
                  <p className="text-sm text-gray-500 line-clamp-2 mt-2">
                    {product.description}
                  </p>
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-amber-500 text-sm mb-3">
                    <Star className="w-4 h-4 fill-amber-500" />
                    <span className="font-bold text-bakery-chocolate">{product.rating}</span>
                    <span className="text-gray-400">({product.reviews} reviews)</span>
                  </div>
                  <div className="flex items-center justify-between border-t border-bakery-pink/10 pt-3">
                    <span className="text-xl font-extrabold text-bakery-chocolate">
                      AED {product.price}
                    </span>
                    <button 
                      onClick={() => handleOrderProduct(product)}
                      className="px-4 py-2 bg-primary-600 text-white rounded-full text-xs font-bold hover:bg-primary-700 transition-all shadow-sm hover:shadow"
                    >
                      Order
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button 
            onClick={() => { setPage('gallery'); window.scrollTo(0, 0); }}
            className="btn-secondary px-8 py-3 font-bold"
          >
            Explore Full Menu
          </button>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-bakery-softpink/30 py-24 border-y border-bakery-pink/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary-600">The Bake Home Difference</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-bakery-chocolate">Why Choose Us</h2>
            <p className="text-gray-500">Every single cake is baked from scratch with absolute dedication to design and taste.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl border border-bakery-pink/10 text-center space-y-4 hover:-translate-y-2 transition-transform duration-300 shadow-sm hover:shadow-premium">
              <div className="mx-auto w-14 h-14 rounded-2xl bg-primary-50 flex items-center justify-center text-primary-600">
                <Heart className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-bakery-chocolate">Freshly Baked to Order</h3>
              <p className="text-sm text-gray-500">We never freeze our sponges. Everything is baked fresh just before your event.</p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-bakery-pink/10 text-center space-y-4 hover:-translate-y-2 transition-transform duration-300 shadow-sm hover:shadow-premium">
              <div className="mx-auto w-14 h-14 rounded-2xl bg-primary-50 flex items-center justify-center text-primary-600">
                <Award className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-bakery-chocolate">Premium Ingredients</h3>
              <p className="text-sm text-gray-500">Imported chocolates, real butter, and fresh local dairy for uncompromising taste.</p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-bakery-pink/10 text-center space-y-4 hover:-translate-y-2 transition-transform duration-300 shadow-sm hover:shadow-premium">
              <div className="mx-auto w-14 h-14 rounded-2xl bg-primary-50 flex items-center justify-center text-primary-600">
                <Sparkles className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-bakery-chocolate">Customized Designs</h3>
              <p className="text-sm text-gray-500">From vintage piping to fondant art, we tailor the design to match your exact theme.</p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-bakery-pink/10 text-center space-y-4 hover:-translate-y-2 transition-transform duration-300 shadow-sm hover:shadow-premium">
              <div className="mx-auto w-14 h-14 rounded-2xl bg-primary-50 flex items-center justify-center text-primary-600">
                <Heart className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-bakery-chocolate">Home-made Quality</h3>
              <p className="text-sm text-gray-500">Baked in small batches with love and attention to detail that large bakeries can't match.</p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-bakery-pink/10 text-center space-y-4 hover:-translate-y-2 transition-transform duration-300 shadow-sm hover:shadow-premium">
              <div className="mx-auto w-14 h-14 rounded-2xl bg-primary-50 flex items-center justify-center text-primary-600">
                <Clock className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-bakery-chocolate">UAE Delivery Available</h3>
              <p className="text-sm text-gray-500">Safe, temperature-controlled delivery directly to your venue across the UAE.</p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-bakery-pink/10 text-center space-y-4 hover:-translate-y-2 transition-transform duration-300 shadow-sm hover:shadow-premium">
              <div className="mx-auto w-14 h-14 rounded-2xl bg-primary-50 flex items-center justify-center text-primary-600">
                <Star className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-bakery-chocolate">Affordable Pricing</h3>
              <p className="text-sm text-gray-500">Premium quality and bespoke designs without the exorbitant price tags.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl font-bold text-bakery-chocolate">Loved by Our Customers</h2>
          <p className="text-gray-500">See what our lovely customers say about our cakes and brownies.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((review) => (
            <div key={review.id} className="bg-white p-8 rounded-3xl border border-bakery-pink/10 shadow-sm hover:shadow-md transition-shadow space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center gap-1 text-amber-500">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-500" />
                  ))}
                </div>
                <p className="text-gray-600 italic leading-relaxed">"{review.text}"</p>
              </div>
              <div className="border-t border-bakery-pink/10 pt-5 flex justify-between items-center">
                <div>
                  <h4 className="font-bold text-bakery-chocolate text-sm">{review.name}</h4>
                  <p className="text-xs text-gray-400 uppercase tracking-wider mt-0.5">{review.location}</p>
                </div>
                <span className="text-xs text-gray-400 bg-gray-50 px-2 py-1 rounded">{review.date}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Instagram Grid Mockup */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <a href="https://instagram.com/the_bakehome.ae" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 group">
            <InstagramIcon className="w-8 h-8 text-primary-600 group-hover:scale-110 transition-transform" />
            <h2 className="text-3xl sm:text-4xl font-bold text-bakery-chocolate group-hover:text-primary-600 transition-colors">
              @the_bakehome.ae
            </h2>
          </a>
          <p className="text-gray-500">Follow us on Instagram for our latest bakes, reels, and behind-the-scenes magic.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-6 gap-3 sm:gap-4">
          {instaPosts.map((post) => (
            <a 
              key={post.id} 
              href="https://instagram.com/the_bakehome.ae" 
              target="_blank" 
              rel="noreferrer"
              className="group relative overflow-hidden aspect-square rounded-2xl bg-gray-200 block shadow-sm"
            >
              <img 
                src={post.img} 
                alt="Instagram post" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-primary-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <InstagramIcon className="w-8 h-8 text-white" />
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* CTA / Contact Quick details */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <div className="bg-gradient-to-r from-bakery-chocolate to-bakery-dark rounded-[2.5rem] p-12 lg:p-16 text-white relative overflow-hidden shadow-2xl text-center md:text-left">
          <div className="absolute top-0 right-0 transform translate-x-1/3 -translate-y-1/3 w-96 h-96 bg-primary-500/20 rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-0 left-0 transform -translate-x-1/3 translate-y-1/3 w-64 h-64 bg-emerald-500/20 rounded-full filter blur-3xl"></div>
          
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            <div className="md:col-span-2 space-y-4">
              <h2 className="text-3xl md:text-5xl font-bold font-serif leading-tight">
                Ready to Order?
              </h2>
              <p className="text-gray-300 max-w-lg text-lg">
                Let's discuss and customize your dream cake. Drop us a message on WhatsApp and we'll take it from there.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-end">
              <a 
                href="https://wa.me/971504676263?text=Hello%20The%20Bake%20Home,%20I'd%20like%20to%20place%20an%20order." 
                target="_blank" 
                rel="noreferrer"
                className="btn-secondary bg-white hover:bg-emerald-50 text-bakery-dark border-0 flex items-center justify-center gap-2 py-4 px-8 text-base font-bold shadow-xl hover:shadow-2xl"
              >
                <WhatsAppIcon className="w-6 h-6 text-emerald-600" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
