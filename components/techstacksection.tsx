"use client"

import React, { useEffect, useState } from 'react';
import { Cpu, Database, Cloud, Zap, Layers, Server, Code, Box } from 'lucide-react';

const TechStackSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // FIX: Use a small timeout to avoid the synchronous setState warning.
    // This ensures the component mounts first, then triggers the animation.
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  const tools = [
    { name: "n8n", category: "AUTOMATION", icon: <Zap className="w-5 h-5" /> },
    { name: "Supabase", category: "DATABASE", icon: <Database className="w-5 h-5" /> },
    { name: "OpenAI", category: "AI / ML", icon: <Cpu className="w-5 h-5" /> },
    { name: "AWS", category: "CLOUD", icon: <Cloud className="w-5 h-5" /> },
    { name: "AutoGen", category: "AI AGENTS", icon: <Layers className="w-5 h-5" /> },
    { name: "Microsoft Foundry", category: "AI PLATFORM", icon: <Server className="w-5 h-5" /> },
    { name: "AWS SageMaker", category: "ML PLATFORM", icon: <Code className="w-5 h-5" /> },
    { name: "AWS Bedrock", category: "GEN AI", icon: <Box className="w-5 h-5" /> },
  ];

  const coreStack = [
    { label: "AUTOMATION", value: "n8n" },
    { label: "DATABASE", value: "Supabase" },
    { label: "AI AGENTS", value: "AutoGen" },
    { label: "AI PLATFORM", value: "Microsoft Foundry" },
  ];

  return (
    <section className="bg-black text-white py-24 px-6 font-sans selection:bg-[#00F0C0] selection:text-black relative overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#00F0C0]/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header */}
        <div className={`text-center mb-16 space-y-4 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            Built With Industry-Leading Tools
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            We leverage the most powerful automation and AI platforms to deliver results.
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {tools.map((tool, index) => (
            <div 
              key={index}
              className={`
                bg-[#0A0A0A] border border-white/10 p-6 rounded-sm flex flex-col items-center justify-center gap-3 text-center
                hover:border-[#00F0C0]/50 hover:bg-[#111] hover:-translate-y-1 transition-all duration-300 group
                opacity-0 animate-fade-in-up
              `}
              style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
            >
              {/* Icon Container */}
              <div className="w-10 h-10 bg-[#151515] rounded-full flex items-center justify-center text-gray-400 group-hover:text-[#00F0C0] group-hover:bg-[#00F0C0]/10 transition-colors">
                {tool.icon}
              </div>
              
              <div>
                <h3 className="font-bold text-lg text-white group-hover:text-[#00F0C0] transition-colors">{tool.name}</h3>
                <span className="text-[10px] tracking-widest font-bold text-gray-600 uppercase mt-1 block group-hover:text-gray-400 transition-colors">
                  {tool.category}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Core Architecture Highlight Box */}
        <div 
          className="bg-[#080808] border border-white/10 rounded-sm p-8 mt-4 relative overflow-hidden animate-pulse-border"
        >
          {/* Subtle cyan glow line at the top */}
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#00F0C0] to-transparent opacity-50"></div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:divide-x md:divide-white/5">
            {coreStack.map((item, index) => (
              <div key={index} className="flex flex-col items-center md:items-start px-4 text-center md:text-left">
                <span className="text-[10px] tracking-widest font-bold text-gray-500 uppercase mb-2">
                  {item.label}
                </span>
                <span className="text-xl md:text-2xl font-bold text-[#00F0C0] filter drop-shadow-[0_0_8px_rgba(0,240,192,0.3)]">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Animation Styles */}
      <style jsx>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.6s ease-out forwards;
        }
        @keyframes pulseBorder {
          0%, 100% { border-color: rgba(255, 255, 255, 0.1); box-shadow: 0 0 0 rgba(0, 240, 192, 0); }
          50% { border-color: rgba(0, 240, 192, 0.2); box-shadow: 0 0 20px rgba(0, 240, 192, 0.05); }
        }
        .animate-pulse-border {
          animation: pulseBorder 4s infinite ease-in-out;
        }
      `}</style>
    </section>
  );
};

export default TechStackSection;