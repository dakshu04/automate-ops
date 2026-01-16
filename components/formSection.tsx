"use client";

import React, { useState } from 'react';
import { CheckCircle2, Send, Loader2 } from 'lucide-react';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    company: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // -----------------------------------------------------------------------
    // TODO: CONNECT YOUR DATABASE HERE
    // Example: await supabase.from('leads').insert([formData])
    // or: await fetch('https://your-n8n-webhook.com', { method: 'POST', body: JSON.stringify(formData) })
    // -----------------------------------------------------------------------
    
    console.log("Form Data to submit:", formData);
    
    // Simulate network delay for effect
    setTimeout(() => {
      setIsSubmitting(false);
      alert("Thanks! We'll be in touch soon.");
      setFormData({ fullName: '', email: '', company: '', message: '' });
    }, 1500);
  };

  return (
    <section className="bg-black text-white py-24 px-6 font-sans selection:bg-[#00F0C0] selection:text-black border-t border-white/5">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        
        {/* Left Column: Copy & Value Props */}
        <div className="space-y-8">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              Ready to Automate?
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              Book your free automation audit and discover how AI agents 
              can transform your business operations.
            </p>
          </div>

          <ul className="space-y-5">
            {[
              "Free 30-minute consultation",
              "Custom automation roadmap",
              "ROI analysis and projections"
            ].map((item, index) => (
              <li key={index} className="flex items-center gap-3 text-lg font-medium">
                <CheckCircle2 className="w-6 h-6 text-[#00F0C0]" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Right Column: The Form */}
        <div className="bg-[#0A0A0A] border border-white/10 p-8 rounded-sm shadow-2xl relative group">
          {/* Subtle Glow Effect behind the form */}
          <div className="absolute -inset-1 bg-gradient-to-r from-[#00F0C0]/20 to-purple-600/20 rounded-sm blur opacity-0 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
          
          <form onSubmit={handleSubmit} className="relative z-10 space-y-6">
            
            {/* Full Name */}
            <div className="space-y-2">
              <label htmlFor="fullName" className="text-sm font-bold text-gray-300">Full Name</label>
              <input
                type="text"
                name="fullName"
                id="fullName"
                placeholder="John Doe"
                required
                value={formData.fullName}
                onChange={handleChange}
                className="w-full bg-[#111] border border-gray-800 rounded p-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#00F0C0] focus:ring-1 focus:ring-[#00F0C0] transition-all"
              />
            </div>

            {/* Email Address */}
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-bold text-gray-300">Email Address</label>
              <input
                type="email"
                name="email"
                id="email"
                placeholder="john@company.com"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-[#111] border border-gray-800 rounded p-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#00F0C0] focus:ring-1 focus:ring-[#00F0C0] transition-all"
              />
            </div>

            {/* Company Name */}
            <div className="space-y-2">
              <label htmlFor="company" className="text-sm font-bold text-gray-300">Company Name</label>
              <input
                type="text"
                name="company"
                id="company"
                placeholder="Your Company Inc."
                value={formData.company}
                onChange={handleChange}
                className="w-full bg-[#111] border border-gray-800 rounded p-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#00F0C0] focus:ring-1 focus:ring-[#00F0C0] transition-all"
              />
            </div>

            {/* Message / Needs */}
            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-bold text-gray-300">What do you want to automate?</label>
              <textarea
                name="message"
                id="message"
                rows={4}
                placeholder="Tell us about your automation needs..."
                required
                value={formData.message}
                onChange={handleChange}
                className="w-full bg-[#111] border border-gray-800 rounded p-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#00F0C0] focus:ring-1 focus:ring-[#00F0C0] transition-all resize-none"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#00F0C0] text-black font-bold py-4 rounded flex items-center justify-center gap-2 hover:bg-[#00dbaf] transition-all disabled:opacity-70 disabled:cursor-not-allowed group/btn"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  Book Your Automation Audit
                  <Send className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </>
              )}
            </button>
            
          </form>
        </div>

      </div>
    </section>
  );
};

export default ContactSection;