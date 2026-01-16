import React from 'react';
import { Users, Database, Bot, Workflow, ArrowUpRight } from 'lucide-react';

const ServicesSection = () => {
  const services = [
    {
      id: 1,
      title: "CRM & Lead Automation",
      description: "Automatically capture, qualify, and nurture leads through intelligent workflows that never miss an opportunity. We sync your data across all platforms in real-time.",
      icon: <Users className="w-6 h-6 text-[#00F0C0]" />,
      tags: ["HubSpot", "Salesforce", "Airtable"],
      colSpan: "md:col-span-2", // Spans full width on desktop
    },
    {
      id: 2,
      title: "Database Infrastructure",
      description: "Enterprise-grade Supabase & SQL solutions for real-time data management, secure authentication, and scalable storage architecture.",
      icon: <Database className="w-6 h-6 text-[#00F0C0]" />,
      tags: ["Supabase", "PostgreSQL", "Redis"],
      colSpan: "md:col-span-1", // Standard square
    },
    {
      id: 3,
      title: "Custom AI Chatbots",
      description: "Deploy intelligent conversational agents powered by GPT-4 that understand context, handle support tickets, and deliver instant results.",
      icon: <Bot className="w-6 h-6 text-[#00F0C0]" />,
      tags: ["OpenAI", "LangChain", "Pinecone"],
      colSpan: "md:col-span-1", // Standard square
    },
    {
      id: 4,
      title: "API Integrations",
      description: "Connect your entire tech stack with custom n8n workflows. We build robust bridges between legacy systems and modern SaaS tools to eliminate data silos.",
      icon: <Workflow className="w-6 h-6 text-[#00F0C0]" />,
      tags: ["n8n", "REST API", "GraphQL"],
      colSpan: "md:col-span-2", // Spans full width on desktop
    }
  ];

  return (
    <section className="bg-black text-white py-24 px-6 font-sans selection:bg-[#00F0C0] selection:text-black border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            Services That Scale
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Enterprise solutions built with cutting-edge automation technology, designed to grow with your business.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service) => (
            <div 
              key={service.id}
              className={`
                ${service.colSpan} 
                bg-[#0A0A0A] border border-white/10 rounded-sm p-8 
                hover:border-[#00F0C0]/50 hover:bg-[#111] transition-all duration-300 group relative overflow-hidden
              `}
            >
              {/* Hover Gradient Glow Effect */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#00F0C0]/5 rounded-full blur-[50px] -translate-y-1/2 translate-x-1/2 group-hover:bg-[#00F0C0]/10 transition-colors duration-500"></div>

              {/* Icon & Title Row */}
              <div className="flex items-start justify-between mb-6 relative z-10">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#1A1A1A] rounded-sm flex items-center justify-center border border-white/5 group-hover:border-[#00F0C0]/30 transition-colors">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-bold">{service.title}</h3>
                </div>
                
                {/* Arrow Icon on Hover */}
                <ArrowUpRight className="text-[#00F0C0] opacity-0 -translate-x-2 translate-y-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300" />
              </div>

              {/* Description */}
              <p className="text-gray-400 leading-relaxed mb-8 relative z-10">
                {service.description}
              </p>

              {/* Tech Tags */}
              <div className="flex flex-wrap gap-2 mt-auto relative z-10">
                {service.tags.map((tag, i) => (
                  <span 
                    key={i} 
                    className="text-xs font-mono text-gray-500 bg-[#151515] px-2 py-1 rounded border border-white/5 group-hover:border-white/10 transition-colors"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ServicesSection;