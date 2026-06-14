import React from 'react';

export default function Privacy() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8 animate-fade-in text-gray-600 leading-relaxed">
      <div className="text-center space-y-4 mb-12">
        <h1 className="text-4xl font-bold text-bakery-chocolate">Privacy Policy</h1>
        <p className="text-gray-500">Last updated: {new Date().toLocaleDateString()}</p>
      </div>

      <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-bakery-pink/10 space-y-8">
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-bakery-chocolate">1. Information We Collect</h2>
          <p>
            When you place an order or contact us via WhatsApp, email, or our website, we may collect personal information such as your name, delivery address, phone number, and email address. We also collect specific details regarding your event or celebration to customize your order.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-bakery-chocolate">2. How We Use Your Information</h2>
          <p>
            We use your personal information solely to fulfill your orders, communicate with you about your order status, arrange delivery, and respond to your inquiries. We may occasionally use your contact details to send you updates or special offers, but you may opt out of these communications at any time.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-bakery-chocolate">3. Data Protection and Security</h2>
          <p>
            We are committed to keeping your personal information secure. We implement reasonable technical and organizational measures to protect your data from unauthorized access, loss, or misuse. Your payment details are processed securely through trusted third-party providers, and we do not store your sensitive financial information on our servers.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-bakery-chocolate">4. Third-Party Sharing</h2>
          <p>
            We do not sell, trade, or rent your personal information to third parties. We only share your necessary details (such as delivery address and phone number) with trusted delivery partners strictly for the purpose of getting your order to you safely.
          </p>
        </section>
        
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-bakery-chocolate">5. Changes to This Policy</h2>
          <p>
            We may update our Privacy Policy from time to time. Any changes will be posted on this page with an updated revision date. By continuing to use our services, you acknowledge and accept these changes.
          </p>
        </section>
      </div>
    </div>
  );
}
