import React from 'react';
import { Zap, Twitter, Linkedin, Github } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black text-white py-12 px-6 border-t border-white/10 font-sans">
      <div className="max-w-6xl mx-auto">
        
        {/* Top Section: Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Column */}
          <div className="col-span-1 md:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <Zap className="w-6 h-6 text-[#00F0C0] fill-[#00F0C0]" />
              <span className="text-xl font-bold tracking-tight">Automate Ops</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Enterprise AI Automation Solutions. We help businesses scale by removing manual bottlenecks with intelligent agents.
            </p>
            {/* Social Icons (Optional addition for completeness) */}
            <div className="flex items-center gap-4 pt-2">
              <a href="#" className="text-gray-500 hover:text-[#00F0C0] transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="text-gray-500 hover:text-[#00F0C0] transition-colors"><Linkedin className="w-5 h-5" /></a>
              <a href="#" className="text-gray-500 hover:text-[#00F0C0] transition-colors"><Github className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Links Column 1: Services */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-white">Services</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><a href="#" className="hover:text-[#00F0C0] transition-colors">CRM Automation</a></li>
              <li><a href="#" className="hover:text-[#00F0C0] transition-colors">AI Chatbots</a></li>
              <li><a href="#" className="hover:text-[#00F0C0] transition-colors">API Integration</a></li>
              <li><a href="#" className="hover:text-[#00F0C0] transition-colors">Database Setup</a></li>
            </ul>
          </div>

          {/* Links Column 2: Company */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-white">Company</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><a href="#" className="hover:text-[#00F0C0] transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-[#00F0C0] transition-colors">Case Studies</a></li>
              <li><a href="#" className="hover:text-[#00F0C0] transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-[#00F0C0] transition-colors">Contact</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar: Copyright */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>&copy; 2026 Automate Ops. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;