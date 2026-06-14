import React, { useState, useEffect } from 'react';
import { ShoppingBag, ArrowLeft, CheckCircle } from 'lucide-react';
import { cakeCategories, brownieCategories } from '../data/products';
import { addOrder } from '../utils/db';

export default function OrderForm({ setPage, selectedProduct }) {
  const [formData, setFormData] = useState({
    customer_name: '',
    mobile: '',
    email: '',
    product_name: selectedProduct ? selectedProduct.name : '',
    category: selectedProduct ? selectedProduct.category : 'Custom Cakes',
    quantity: 1,
    weight: selectedProduct && selectedProduct.weightOptions ? selectedProduct.weightOptions[0] : '1 KG',
    flavor: selectedProduct && selectedProduct.flavorOptions ? selectedProduct.flavorOptions[0] : '',
    delivery_date: '',
    delivery_time: 'Anytime',
    delivery_address: '',
    notes: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [orderId, setOrderId] = useState('');

  const allCategories = [...cakeCategories, ...brownieCategories];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const order = await addOrder(formData);
      setOrderId(order.order_id);
      setSuccess(true);
    } catch (error) {
      alert("Something went wrong while submitting your order. Please try again or contact us on WhatsApp.");
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 animate-fade-in text-center space-y-6">
        <div className="mx-auto w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-8">
          <CheckCircle className="w-12 h-12" />
        </div>
        <h1 className="text-4xl font-bold text-bakery-chocolate">Order Confirmed!</h1>
        <p className="text-lg text-gray-500">
          Thank you for choosing The Bake Home. Your order has been placed successfully.
        </p>
        <div className="bg-white border border-bakery-pink/20 p-6 rounded-2xl inline-block mt-4 shadow-sm">
          <p className="text-sm text-gray-400 uppercase font-semibold tracking-widest mb-1">Your Order ID</p>
          <p className="text-3xl font-bold text-primary-600">{orderId}</p>
        </div>
        <p className="text-gray-500 mt-6 max-w-md mx-auto">
          We will contact you shortly on WhatsApp to confirm the final design details and payment link.
        </p>
        <div className="pt-8">
          <button onClick={() => { setPage('home'); window.scrollTo(0, 0); }} className="btn-secondary">
            Return to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in space-y-8">
      
      <button 
        onClick={() => { setPage('gallery'); window.scrollTo(0, 0); }}
        className="flex items-center gap-2 text-gray-500 hover:text-primary-600 transition-colors font-semibold"
      >
        <ArrowLeft className="w-5 h-5" /> Back to Gallery
      </button>

      <div className="text-center max-w-2xl mx-auto space-y-4">
        <h1 className="text-4xl font-bold text-bakery-chocolate">Place Your Order</h1>
        <p className="text-gray-500">
          Fill in the details below and we will bake your dreams into reality!
        </p>
      </div>

      <div className="glass-card p-8 sm:p-12 shadow-premium border border-bakery-pink/10">
        <form onSubmit={handleSubmit} className="space-y-8">
          
          {/* Customer Details */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-bakery-chocolate border-b border-bakery-pink/20 pb-2">
              1. Your Details
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="label-text">Full Name *</label>
                <input required type="text" name="customer_name" value={formData.customer_name} onChange={handleChange} className="input-field" placeholder="Sarah Ahmed" />
              </div>
              <div>
                <label className="label-text">Mobile / WhatsApp Number *</label>
                <input required type="tel" name="mobile" value={formData.mobile} onChange={handleChange} className="input-field" placeholder="050xxxxxxx" />
              </div>
              <div className="md:col-span-2">
                <label className="label-text">Email Address (Optional)</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} className="input-field" placeholder="sarah@example.com" />
              </div>
            </div>
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-bakery-chocolate border-b border-bakery-pink/20 pb-2">
              2. Order Details
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="label-text">Category *</label>
                <select name="category" value={formData.category} onChange={handleChange} className="input-field">
                  {allCategories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </select>
              </div>
              <div>
                <label className="label-text">Product Name *</label>
                <input required type="text" name="product_name" value={formData.product_name} onChange={handleChange} className="input-field" placeholder="e.g. Princess Theme Cake" />
              </div>
              <div>
                <label className="label-text">Weight / Size *</label>
                <input required type="text" name="weight" value={formData.weight} onChange={handleChange} className="input-field" placeholder="e.g. 1 KG, Box of 6" />
              </div>
              <div>
                <label className="label-text">Flavor Preference</label>
                <input type="text" name="flavor" value={formData.flavor} onChange={handleChange} className="input-field" placeholder="e.g. Chocolate Fudge" />
              </div>
            </div>
          </div>

          {/* Delivery Details */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-bakery-chocolate border-b border-bakery-pink/20 pb-2">
              3. Delivery Details
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="label-text">Date Required *</label>
                <input required type="date" name="delivery_date" value={formData.delivery_date} onChange={handleChange} className="input-field" />
              </div>
              <div>
                <label className="label-text">Preferred Time</label>
                <select name="delivery_time" value={formData.delivery_time} onChange={handleChange} className="input-field">
                  <option value="Morning (9 AM - 12 PM)">Morning (9 AM - 12 PM)</option>
                  <option value="Afternoon (12 PM - 4 PM)">Afternoon (12 PM - 4 PM)</option>
                  <option value="Evening (4 PM - 9 PM)">Evening (4 PM - 9 PM)</option>
                  <option value="Anytime">Anytime</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="label-text">Delivery Address *</label>
                <textarea required name="delivery_address" value={formData.delivery_address} onChange={handleChange} rows="2" className="input-field" placeholder="Full address including Emirate..." />
              </div>
              <div className="md:col-span-2">
                <label className="label-text">Customization Notes & Instructions</label>
                <textarea name="notes" value={formData.notes} onChange={handleChange} rows="3" className="input-field" placeholder="Any specific colors, themes, or dietary requirements? (E.g. Less sugar, vegan, pink theme)" />
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-6 border-t border-bakery-pink/20">
            <button 
              type="submit" 
              disabled={isSubmitting}
              className={`btn-primary w-full py-4 text-lg font-bold flex justify-center items-center gap-3 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
            >
              <ShoppingBag className="w-6 h-6" />
              {isSubmitting ? 'Submitting Order...' : 'Submit Order'}
            </button>
            <p className="text-xs text-center text-gray-400 mt-4">
              By submitting this order, you agree to our Terms & Conditions. No payment is taken right now.
            </p>
          </div>

        </form>
      </div>

    </div>
  );
}
