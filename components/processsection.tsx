import React from 'react';
import { Search, Wrench, TrendingUp } from 'lucide-react';

const ProcessSection = () => {
  const steps = [
    {
      id: "01",
      title: "Audit",
      description: "We analyze your current workflows to identify automation opportunities and bottlenecks.",
      icon: <Search className="w-6 h-6 text-[#00F0C0]" />,
    },
    {
      id: "02",
      title: "Build",
      description: "Our engineers design and develop custom AI agents and n8n workflows tailored to your needs.",
      icon: <Wrench className="w-6 h-6 text-[#00F0C0]" />,
    },
    {
      id: "03",
      title: "Scale",
      description: "Deploy production-ready systems that handle increasing workloads without manual intervention.",
      icon: <TrendingUp className="w-6 h-6 text-[#00F0C0]" />,
    }
  ];

  return (
    <section className="bg-black text-white py-24 md:py-32 font-sans selection:bg-[#00F0C0] selection:text-black">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            Our Process
          </h2>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
            A streamlined approach to transforming your operations with AI automation
          </p>
        </div>

        {/* Process Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div 
              key={step.id} 
              className="bg-[#0A0A0A] border border-white/10 p-8 rounded-sm hover:border-[#00F0C0]/50 transition-colors duration-300 group"
            >
              {/* Step Number */}
              <span className="text-xs font-mono text-[#00F0C0] mb-6 block font-bold tracking-wider">
                {step.id}
              </span>

              {/* Icon Box */}
              <div className="w-14 h-14 bg-[#1A1A1A] flex items-center justify-center mb-8 rounded-sm group-hover:bg-[#222] transition-colors">
                {step.icon}
              </div>

              {/* Content */}
              <h3 className="text-2xl font-bold mb-4">
                {step.title}
              </h3>
              <p className="text-gray-400 leading-relaxed text-sm md:text-base">
                {step.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ProcessSection;