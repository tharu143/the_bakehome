import React from 'react';
import { Sparkles, Heart, Award, ArrowRight } from 'lucide-react';
import { cakeCategories, brownieCategories } from '../data/products';

export default function Services({ setPage }) {
  const allServices = [
    {
      title: "Custom Cakes",
      description: "Bespoke cakes tailored to your theme, colors, and flavor preferences. Perfect for making any event truly unique.",
      image: "https://images.unsplash.com/photo-1562440499-64c9a111f713?auto=format&fit=crop&q=80&w=600",
      icon: <Sparkles className="w-6 h-6 text-primary-600" />
    },
    {
      title: "Wedding & Anniversary",
      description: "Elegant, multi-tiered creations designed with exquisite detail to celebrate your most important milestones.",
      image: "https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&q=80&w=600",
      icon: <Heart className="w-6 h-6 text-primary-600" />
    },
    {
      title: "Kids & Theme Cakes",
      description: "Fun, colorful, and imaginative cakes that bring your child's favorite characters and themes to life.",
      image: "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&q=80&w=600",
      icon: <Award className="w-6 h-6 text-primary-600" />
    },
    {
      title: "Brownies & Dessert Boxes",
      description: "Rich, fudgy brownies and curated dessert boxes perfect for gifting or satisfying your sweet cravings.",
      image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=600",
      icon: <Heart className="w-6 h-6 text-primary-600" />
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16 animate-fade-in">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <span className="text-xs font-semibold uppercase tracking-wider text-primary-600 bg-primary-50 px-3 py-1 rounded-full">
          What We Offer
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-bakery-chocolate">Our Services</h1>
        <p className="text-gray-500 text-lg leading-relaxed">
          From grand wedding centerpieces to intimate dessert boxes, we bake memories for every occasion.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {allServices.map((service, idx) => (
          <div key={idx} className="group relative rounded-3xl overflow-hidden bg-white shadow-premium hover:shadow-premium-hover transition-all duration-300">
            <div className="aspect-w-16 aspect-h-9 overflow-hidden">
              <img 
                src={service.image} 
                alt={service.title} 
                className="w-full h-64 object-cover transform group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            </div>
            <div className="absolute top-4 left-4 bg-white p-3 rounded-2xl shadow-lg">
              {service.icon}
            </div>
            <div className="relative p-8 bg-white -mt-12 mx-4 rounded-2xl shadow-lg group-hover:-translate-y-2 transition-transform duration-300 border border-bakery-pink/10">
              <h3 className="text-2xl font-bold text-bakery-chocolate mb-3">{service.title}</h3>
              <p className="text-gray-600 mb-6 line-clamp-2">{service.description}</p>
              <button 
                onClick={() => { setPage('gallery'); window.scrollTo(0, 0); }}
                className="flex items-center gap-2 text-primary-600 font-bold hover:text-primary-700 transition-colors"
              >
                View Gallery <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Categories List */}
      <div className="bg-bakery-softpink/20 rounded-3xl p-12 text-center space-y-8">
        <h2 className="text-3xl font-bold text-bakery-chocolate">Baking For Every Celebration</h2>
        <div className="flex flex-wrap justify-center gap-3">
          {[...cakeCategories, ...brownieCategories].map(cat => (
            <span key={cat} className="px-4 py-2 bg-white rounded-full text-sm font-semibold text-bakery-dark border border-bakery-pink/20 shadow-sm">
              {cat}
            </span>
          ))}
        </div>
        <button 
          onClick={() => { setPage('contact'); window.scrollTo(0, 0); }}
          className="btn-primary mt-4"
        >
          Request Custom Order
        </button>
      </div>

    </div>
  );
}
