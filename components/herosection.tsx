'use client'
import { Zap, Gift, ArrowRight, Sun, Menu } from 'lucide-react';

const HeroSection = () => {
  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-[#00F0C0] selection:text-black overflow-hidden relative flex flex-col">
      
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-5 max-w-7xl mx-auto w-full relative z-20 shrink-0">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Zap className="w-6 h-6 text-[#00F0C0] fill-[#00F0C0]" />
          <span className="text-lg font-bold tracking-tight">Automate Ops</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 text-gray-400 text-sm font-medium">
          <a href="#" className="hover:text-white transition-colors">Services</a>
          <a href="#" className="hover:text-white transition-colors">Process</a>
          <a href="#" className="hover:text-white transition-colors">Tech Stack</a>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          <button className="p-2 border border-gray-800 rounded hover:bg-gray-900 transition-colors hidden sm:block text-gray-400">
            <Sun className="w-5 h-5" />
          </button>
          <button className="bg-[#00F0C0] text-black font-semibold px-5 py-2.5 rounded hover:bg-[#00dbaf] transition-colors text-sm">
            Get Started
          </button>
          {/* Mobile Menu Icon */}
          <button className="md:hidden text-gray-400">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* Main Hero Content */}
      {/* Changed padding from 'pt-12 md:pt-24' to 'pt-6 md:pt-12' to reduce gap.
        Added 'flex-1 flex items-center' to make it fill the remaining height and center vertically.
      */}
      <main className="max-w-7xl mx-auto px-6 pt-6 md:pt-12 pb-20 grid md:grid-cols-2 gap-8 md:gap-16 items-center relative z-10 flex-1">
        
        {/* Left Column: Text */}
        <div className="space-y-8 flex flex-col justify-center">
          
          {/* Badges Container */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Badge 1 */}
            <div className="flex items-center gap-2 bg-[#1A1A1A] border border-gray-800 px-3 py-1.5 rounded text-xs font-medium text-gray-300">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              AI-Powered Automation
            </div>
            {/* Badge 2 */}
            <div className="flex items-center gap-2 bg-[#00F0C0] px-3 py-1.5 rounded text-xs font-bold text-black">
              <Gift className="w-3.5 h-3.5" />
              1 Month Free Trial
            </div>
          </div>

          {/* Heading */}
          <h1 className="text-5xl md:text-[4rem] leading-[1.1] font-bold tracking-tight">
            Automate Your <br />
            Growth with <br />
            Custom AI <br />
            Agents
          </h1>

          {/* Subheading */}
          <p className="text-gray-400 text-lg md:text-xl max-w-lg leading-relaxed">
            We build enterprise-grade n8n workflows and AI systems 
            that handle manual tasks 24/7 so you can focus on scaling.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button className="bg-[#00F0C0] text-black font-bold px-8 py-3.5 rounded flex items-center gap-2 hover:bg-[#00dbaf] transition-all group">
              Start Free Trial
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="bg-[#111111] text-white border border-gray-700 font-medium px-8 py-3.5 rounded hover:bg-gray-800 transition-colors">
              View Our Tech Stack
            </button>
          </div>
        </div>

        {/* Right Column: New 3D AI/Automation Visual */}
        <div className="relative h-full w-full flex items-center justify-center pointer-events-none min-h-[400px]">
          {/* Background Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[90%] max-w-[600px] max-h-[600px] bg-[#00F0C0]/10 blur-[100px] rounded-full"></div>
          
          {/* 3D Neural Network SVG Visual */}
          <svg viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto max-w-[600px] animate-slow-pulse">
            <defs>
              {/* Radial Gradient to give spheres a 3D look */}
              <radialGradient id="sphere-grad" cx="30%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
                <stop offset="40%" stopColor="#00F0C0" />
                <stop offset="100%" stopColor="#001a15" />
              </radialGradient>
              {/* Linear gradient for glowing lines */}
              <linearGradient id="line-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#00F0C0" stopOpacity="0.1" />
                <stop offset="50%" stopColor="#00F0C0" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#00F0C0" stopOpacity="0.1" />
              </linearGradient>
            </defs>

            {/* Connections (Lines) with a flowing dash animation */}
            <g stroke="url(#line-grad)" strokeWidth="1.5" fill="none" opacity="0.7">
              <path d="M 300 300 L 150 150 M 300 300 L 450 150 M 300 300 L 150 450 M 300 300 L 450 450" className="animate-dash" />
              <path d="M 150 150 L 100 250 M 150 150 L 250 100 M 450 150 L 500 250 M 450 150 L 350 100" opacity="0.5" className="animate-dash" style={{animationDuration: '15s'}} />
              <path d="M 150 450 L 100 350 M 150 450 L 250 500 M 450 450 L 500 350 M 450 450 L 350 500" opacity="0.5" className="animate-dash" style={{animationDuration: '18s'}} />
            </g>
            
            {/* Nodes (Spheres) placed in a 3D-like structure */}
            <g fill="url(#sphere-grad)">
              {/* Central Node - Pulsing */}
              <circle cx="300" cy="300" r="35" className="animate-pulse-fast" filter="drop-shadow(0 0 10px #00F0C0)" />
              
              {/* Inner Ring Nodes */}
              <circle cx="150" cy="150" r="18" />
              <circle cx="450" cy="150" r="18" />
              <circle cx="150" cy="450" r="18" />
              <circle cx="450" cy="450" r="18" />

              {/* Outer Ring Nodes - Smaller, more transparent to create depth */}
              <g opacity="0.8">
                <circle cx="100" cy="250" r="10" /> <circle cx="250" cy="100" r="10" />
                <circle cx="500" cy="250" r="10" /> <circle cx="350" cy="100" r="10" />
                <circle cx="100" cy="350" r="10" /> <circle cx="250" cy="500" r="10" />
                <circle cx="500" cy="350" r="10" /> <circle cx="350" cy="500" r="10" />
              </g>
              
              {/* Distant Nodes - Smallest, most transparent */}
              <g opacity="0.5">
                 <circle cx="300" cy="50" r="6" /> <circle cx="300" cy="550" r="6" />
                 <circle cx="50" cy="300" r="6" /> <circle cx="550" cy="300" r="6" />
              </g>
            </g>
          </svg>
        </div>
      </main>

      

      {/* Custom CSS for the SVG animations */}
      <style jsx>{`
        .animate-slow-pulse {
          animation: slowPulse 8s ease-in-out infinite;
        }
        .animate-pulse-fast {
          animation: pulseFast 3s ease-in-out infinite;
        }
        .animate-dash {
          stroke-dasharray: 10 20;
          animation: dash 20s linear infinite;
        }
        @keyframes slowPulse {
          0%, 100% { transform: scale(1); opacity: 0.95; }
          50% { transform: scale(1.03); opacity: 1; }
        }
        @keyframes pulseFast {
          0%, 100% { transform: scale(1); filter: brightness(1) drop-shadow(0 0 10px #00F0C0); }
          50% { transform: scale(1.08); filter: brightness(1.2) drop-shadow(0 0 15px #00F0C0); }
        }
        @keyframes dash {
          to {
            stroke-dashoffset: -200;
          }
        }
      `}</style>

    </div>
  );
};

export default HeroSection;