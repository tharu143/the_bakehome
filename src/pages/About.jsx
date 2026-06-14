import React from 'react';
import { Heart, Sparkles, ShieldCheck, Zap } from 'lucide-react';

export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-20 animate-fade-in">
      
      {/* Editorial Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-semibold uppercase tracking-wider text-primary-600 bg-primary-50 px-3 py-1 rounded-full">
          The Craftsmanship
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-bakery-chocolate">About Us</h1>
        <p className="text-gray-500 text-lg leading-relaxed">
          Crafting delightful moments with oven-fresh custom creations and passion.
        </p>
      </div>

      {/* Brand Story Section */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-6">
          <h2 className="text-3xl font-bold text-bakery-chocolate">
            Started with a Passion for Baking
          </h2>
          <p className="text-gray-600 leading-relaxed text-lg">
            <strong>The Bake Home</strong> is a home-based bakery in Sharjah specializing in handcrafted custom cakes and desserts. 
          </p>
          <p className="text-gray-600 leading-relaxed text-lg">
            Every cake is freshly baked and designed with attention to detail, making every celebration memorable. From birthdays and anniversaries to special occasions and corporate events, we create personalized cakes that taste as good as they look.
          </p>
          <p className="text-gray-600 leading-relaxed text-lg">
            Our reputation is built on absolute attention to detail, premium ingredients, and a personal touch that commercial bakeries simply cannot match.
          </p>
        </div>
        <div className="relative">
          <div className="absolute inset-0 bg-primary-100/50 rounded-3xl transform rotate-3 transition-transform duration-500 hover:rotate-6"></div>
          <img 
            src="https://images.unsplash.com/photo-1550617931-e17a7b70dce2?auto=format&fit=crop&q=80&w=600" 
            alt="Handcrafting cakes" 
            className="relative rounded-3xl object-cover w-full h-[400px] shadow-lg transition-transform duration-500 hover:scale-105"
          />
        </div>
      </section>

      {/* Mission & Vision Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="glass-card p-10 space-y-4 hover:shadow-premium transition-shadow duration-300 transform hover:-translate-y-1">
          <div className="w-12 h-12 rounded-2xl bg-primary-100 flex items-center justify-center text-primary-600 mb-6">
            <Zap className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-bold text-bakery-chocolate">Our Mission</h3>
          <p className="text-gray-600 leading-relaxed">
            To provide our clients in the UAE with custom-designed cakes and gourmet desserts that elevate their celebrations. We aim to offer an easy ordering process, reliable delivery, and premium taste, making every occasion unforgettable.
          </p>
        </div>

        <div className="glass-card p-10 space-y-4 hover:shadow-premium transition-shadow duration-300 transform hover:-translate-y-1">
          <div className="w-12 h-12 rounded-2xl bg-primary-100 flex items-center justify-center text-primary-600 mb-6">
            <Sparkles className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-bold text-bakery-chocolate">Our Vision</h3>
          <p className="text-gray-600 leading-relaxed">
            To become the premier destination for custom theme cakes and dessert orders in Sharjah and Dubai, recognized for our artistic designs, mouth-watering flavors, and excellent customer service, while retaining our signature home-style warmth.
          </p>
        </div>
      </section>

      {/* Fresh Ingredients & Quality Promise */}
      <section className="bg-bakery-softpink/20 rounded-3xl p-8 md:p-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-16 -mr-16 bg-primary-200/40 w-64 h-64 rounded-full filter blur-3xl"></div>
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
          <div className="lg:col-span-1 space-y-4">
            <span className="text-xs font-semibold uppercase text-primary-600 tracking-wider">
              Zero Compromise
            </span>
            <h2 className="text-3xl font-bold text-bakery-chocolate">Our Quality Promise</h2>
            <p className="text-sm text-gray-500">
              We stand by our baking ethics and ensure only the best treats arrive at your doorstep anywhere in the UAE.
            </p>
          </div>

          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="space-y-3 bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-sm border border-bakery-pink/10 hover:shadow-md transition-shadow">
              <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-bakery-chocolate">Freshly Baked</h4>
              <p className="text-sm text-gray-500">
                All our products are baked fresh to order. We never freeze our sponges or compromise on freshness.
              </p>
            </div>

            <div className="space-y-3 bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-sm border border-bakery-pink/10 hover:shadow-md transition-shadow">
              <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-bakery-chocolate">Premium Ingredients</h4>
              <p className="text-sm text-gray-500">
                We use imported fine chocolates, real butter, and premium extracts to give our cakes their signature richness.
              </p>
            </div>

            <div className="space-y-3 bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-sm border border-bakery-pink/10 hover:shadow-md transition-shadow">
              <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-bakery-chocolate">Home-made Quality</h4>
              <p className="text-sm text-gray-500">
                Baked in a pristine home-kitchen environment, meaning each batch gets individual love and attention.
              </p>
            </div>

            <div className="space-y-3 bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-sm border border-bakery-pink/10 hover:shadow-md transition-shadow">
              <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-bakery-chocolate">UAE Delivery</h4>
              <p className="text-sm text-gray-500">
                Safe and timely delivery available across the UAE in specialized temperature-controlled vehicles.
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
