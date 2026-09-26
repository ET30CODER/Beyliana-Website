'use client';

import { useState } from 'react';
import PageHero from '@/components/PageHero';
import Link from 'next/link';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    category: 'General Inquiry',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // For now, this formats the message and opens WhatsApp
    const text = `Hi Beyliana, my name is ${formData.name}.%0A%0A*Category:* ${formData.category}%0A*Message:* ${formData.message}%0A%0A*Contact:* ${formData.phone} / ${formData.email}`;
    window.open(`https://wa.me/8615258994802?text=${text}`, '_blank');
  };

  return (
    <main>
      <PageHero 
        title="Let's Move Your Cargo"
        subtitle="Have a question or ready to start importing? Our team in Addis Ababa and Guangzhou is ready to help."
        breadcrumb="Contact Us"
      />

      {/* MAIN CONTACT SECTION */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            
            {/* LEFT SIDE: CONTACT INFO */}
            <div className="space-y-10">
              <div>
                <h2 className="text-3xl font-bold text-[#002060] mb-4">Get in Touch</h2>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Whether you need a custom quote for a 40ft container of ceramics, or you're looking to import your first BYD electric vehicle, we are here to guide you through every step.
                </p>
              </div>

              <div className="space-y-6">
                {/* WhatsApp */}
                <a href="https://wa.me/8615258994802" target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl hover:bg-green-50 transition-colors group">
                  <div className="w-12 h-12 rounded-full bg-[#25D366] flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654z"/></svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-[#002060] text-lg">Chat on WhatsApp</h3>
                    <p className="text-gray-600">Fastest response time (24/7)</p>
                    <p className="text-[#F05A28] font-bold mt-1">+86 152 5899 4802</p>
                  </div>
                </a>

                {/* Email */}
                <a href="mailto:info@beyliana.com" className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl hover:bg-blue-50 transition-colors group">
                  <div className="w-12 h-12 rounded-full bg-[#002060] flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-[#002060] text-lg">Email Us</h3>
                    <p className="text-gray-600">For formal quotes and documentation</p>
                    <p className="text-[#F05A28] font-bold mt-1">info@beyliana.com</p>
                  </div>
                </a>

                {/* Phone */}
                <a href="tel:+8615258994802" className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl hover:bg-orange-50 transition-colors group">
                  <div className="w-12 h-12 rounded-full bg-[#F05A28] flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-[#002060] text-lg">Call Us</h3>
                    <p className="text-gray-600">Speak directly with our team</p>
                    <p className="text-[#F05A28] font-bold mt-1">+86 152 5899 4802</p>
                  </div>
                </a>
              </div>
            </div>

            {/* RIGHT SIDE: CONTACT FORM */}
            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-200 shadow-lg">
              <h2 className="text-2xl font-bold text-[#002060] mb-6">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
                  <input type="text" name="name" required value={formData.name} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F05A28] focus:border-transparent" placeholder="Your name" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Phone / WhatsApp</label>
                    <input type="tel" name="phone" required value={formData.phone} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F05A28] focus:border-transparent" placeholder="+251..." />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                    <input type="email" name="email" required value={formData.email} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F05A28] focus:border-transparent" placeholder="you@company.com" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">I am interested in...</label>
                  <select name="category" value={formData.category} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F05A28] focus:border-transparent bg-white">
                    <option>General Inquiry</option>
                    <option>Importing Electric Vehicles</option>
                    <option>Construction Materials (Developer)</option>
                    <option>Shared Container (LCL)</option>
                    <option>Product Sourcing</option>
                    <option>Customs Clearance</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Message</label>
                  <textarea name="message" required rows={4} value={formData.message} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F05A28] focus:border-transparent" placeholder="Tell us what you need to import..."></textarea>
                </div>
                <button type="submit" className="w-full bg-[#F05A28] text-white py-4 rounded-lg font-bold text-lg hover:bg-[#d94e1f] transition-all shadow-lg flex items-center justify-center gap-2">
                  Send via WhatsApp
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* OFFICE LOCATIONS */}
      <section className="py-20 bg-gray-50 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-[#002060] mb-4">Our Global Presence</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-12">With offices in both China and Ethiopia, we bridge the gap between manufacturers and your doorstep.</p>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* China Office */}
            <div className="bg-white p-8 rounded-2xl shadow-md border border-gray-100 text-left">
              <div className="text-4xl mb-4">🇨🇳</div>
              <h3 className="text-2xl font-bold text-[#002060] mb-2">China Office</h3>
              <p className="text-gray-600 mb-4">Sourcing, Quality Control & Export Logistics</p>
              <div className="space-y-2 text-sm text-gray-700">
                <p><strong>Location:</strong> Guangzhou / Chengdu, China</p>
                <p><strong>Hours:</strong> Mon-Sat, 9:00 AM - 6:00 PM (CST)</p>
              </div>
            </div>

            {/* Ethiopia Office */}
            <div className="bg-white p-8 rounded-2xl shadow-md border border-gray-100 text-left">
              <div className="text-4xl mb-4">🇪🇹</div>
              <h3 className="text-2xl font-bold text-[#002060] mb-2">Ethiopia Office</h3>
              <p className="text-gray-600 mb-4">Customs Clearance, Freight & Local Delivery</p>
              <div className="space-y-2 text-sm text-gray-700">
                <p><strong>Location:</strong> Addis Ababa, Bole, Ethiopia</p>
                <p><strong>Hours:</strong> Mon-Sat, 8:30 AM - 5:30 PM (EAT)</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
