import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "How far in advance should I place my order?",
      answer: "For custom theme cakes, we request at least 3-5 days notice. For signature cakes and brownies, 24-48 hours is usually sufficient. However, our calendar fills up quickly on weekends, so earlier is always better!"
    },
    {
      question: "Do you offer delivery in Sharjah/Dubai/Ajman?",
      answer: "Yes, we offer safe, temperature-controlled delivery across Ajman, Sharjah, and Dubai. Delivery charges apply based on the exact location."
    },
    {
      question: "Are your cakes eggless or vegan?",
      answer: "We offer selected eggless options for our cakes and brownies upon request. Please mention your dietary requirements clearly when placing your order on WhatsApp."
    },
    {
      question: "How do I store my cake?",
      answer: "Buttercream and ganache cakes should be stored in the refrigerator but are best enjoyed at room temperature. We recommend taking the cake out 1-2 hours before serving. Fondant cakes should be kept in an air-conditioned room, not the fridge, as condensation can ruin the design."
    },
    {
      question: "Do you have a physical store I can visit?",
      answer: "The Bake Home is a premium home-based bakery. All our orders are prepared in our licensed home kitchen and dispatched directly to your location."
    }
  ];

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-fade-in space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-bakery-chocolate">Frequently Asked Questions</h1>
        <p className="text-gray-500 text-lg">Got questions? We've got answers.</p>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div 
            key={index} 
            className="border border-bakery-pink/20 rounded-2xl bg-white overflow-hidden shadow-sm hover:shadow-md transition-shadow"
          >
            <button
              onClick={() => toggleAccordion(index)}
              className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
            >
              <span className="font-bold text-bakery-chocolate text-lg">{faq.question}</span>
              {openIndex === index ? (
                <ChevronUp className="w-5 h-5 text-primary-600 shrink-0" />
              ) : (
                <ChevronDown className="w-5 h-5 text-gray-400 shrink-0" />
              )}
            </button>
            <div 
              className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${
                openIndex === index ? "max-h-96 pb-6 opacity-100" : "max-h-0 opacity-0"
              }`}
            >
              <p className="text-gray-600 leading-relaxed border-t border-bakery-pink/10 pt-4">
                {faq.answer}
              </p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="text-center bg-bakery-softpink/30 p-8 rounded-3xl mt-12">
        <h3 className="text-xl font-bold text-bakery-chocolate mb-2">Still have questions?</h3>
        <p className="text-gray-500 mb-6">Can't find the answer you're looking for? Please chat to our friendly team.</p>
        <a 
          href="https://wa.me/971504676263" 
          target="_blank" 
          rel="noreferrer" 
          className="btn-primary inline-flex"
        >
          Get in touch
        </a>
      </div>
    </div>
  );
}
