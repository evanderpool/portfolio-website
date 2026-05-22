import React from 'react';
import FadeIn from '../components/FadeIn';

const SERVICES = [
  {
    num: '01',
    name: 'AI Engineering',
    desc: 'Design and deployment of multi-agent systems, RAG pipelines, and LLM-powered applications using Anthropic Claude, Groq, and LangGraph for enterprise-grade automation.',
  },
  {
    num: '02',
    name: 'Data Engineering',
    desc: 'ETL pipeline design, database administration, data migrations, and quality systems — built to keep enterprise data reliable, clean, and audit-ready.',
  },
  {
    num: '03',
    name: 'Data Analytics',
    desc: 'SQL-driven analysis, Power BI and Tableau dashboards, and data storytelling that turns raw records into clear decisions and operational insight.',
  },
  {
    num: '04',
    name: 'Content Creation',
    desc: 'Technical curriculum design, digital marketing assets, and brand visuals — produced with Adobe Creative Suite and the same precision applied to the systems behind them.',
  },
  {
    num: '05',
    name: 'Web Development',
    desc: 'Full-stack applications with React, Next.js, TypeScript, and FastAPI — from interactive frontends to streaming REST APIs, deployed and production-ready.',
  },
];

const ServicesSection: React.FC = () => {
  return (
    <section
      id="price"
      className="bg-white rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px]
        px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
    >
      {/* Heading */}
      <FadeIn delay={0} y={40}>
        <h2
          className="text-[#0C0C0C] font-black uppercase text-center leading-none tracking-tight
            mb-16 sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Services
        </h2>
      </FadeIn>

      {/* Service list */}
      <div className="max-w-5xl mx-auto">
        {SERVICES.map((s, i) => (
          <FadeIn key={s.num} delay={i * 0.1} y={30}>
            <div
              className="flex items-start gap-6 md:gap-10
                py-8 sm:py-10 md:py-12"
              style={{
                borderTop: i === 0 ? '1px solid rgba(12,12,12,0.15)' : undefined,
                borderBottom: '1px solid rgba(12,12,12,0.15)',
              }}
            >
              {/* Number */}
              <span
                className="font-black text-[#0C0C0C] leading-none flex-shrink-0"
                style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
              >
                {s.num}
              </span>

              {/* Name + Description */}
              <div className="flex flex-col justify-center gap-2 pt-2">
                <span
                  className="font-medium uppercase text-[#0C0C0C] leading-tight"
                  style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                >
                  {s.name}
                </span>
                <span
                  className="font-light leading-relaxed max-w-2xl text-[#0C0C0C]"
                  style={{
                    fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)',
                    opacity: 0.6,
                  }}
                >
                  {s.desc}
                </span>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;
