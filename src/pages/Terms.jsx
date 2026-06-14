import React from 'react';

export default function Terms() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8 animate-fade-in text-gray-600 leading-relaxed">
      <div className="text-center space-y-4 mb-12">
        <h1 className="text-4xl font-bold text-bakery-chocolate">Terms & Conditions</h1>
        <p className="text-gray-500">Last updated: {new Date().toLocaleDateString()}</p>
      </div>

      <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-bakery-pink/10 space-y-8">
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-bakery-chocolate">1. Order Placement and Payment</h2>
          <p>
            All orders are subject to availability and acceptance. An order is only confirmed once a 50% non-refundable deposit or full payment has been received. We accept payments via bank transfer or accepted payment links. We reserve the right to refuse or cancel any order.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-bakery-chocolate">2. Cancellations and Modifications</h2>
          <p>
            Cancellations must be made at least 72 hours before the scheduled delivery/pickup time to receive a credit for a future order. The 50% deposit is non-refundable. Modifications to cake design, flavors, or size must be requested at least 4 days in advance and may incur additional charges.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-bakery-chocolate">3. Delivery and Pickup</h2>
          <p>
            While we take the utmost care during transportation, The Bake Home is not liable for any damage to the cake once it has been delivered and signed for, or once it leaves our premises in the case of self-pickup. It is the customer's responsibility to ensure a safe environment (e.g., air-conditioned space) for the cake.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-bakery-chocolate">4. Allergies and Dietary Requirements</h2>
          <p>
            Our products are prepared in a kitchen that handles nuts, dairy, wheat, and soy. While we take precautions to prevent cross-contamination, we cannot guarantee that any product is 100% free of allergens. Please disclose any severe allergies before placing an order.
          </p>
        </section>
        
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-bakery-chocolate">5. Photography and Marketing</h2>
          <p>
            We reserve the right to photograph our cakes and use those images for marketing, promotional, and portfolio purposes across our social media platforms and website. If you prefer us not to share your specific design, please let us know beforehand.
          </p>
        </section>
      </div>
    </div>
  );
}
