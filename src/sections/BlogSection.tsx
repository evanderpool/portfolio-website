import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import FadeIn from '../components/FadeIn';
import FloatingCard from '../components/FloatingCard';

interface BlogPost {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  image: string;
  accentColor: string; // for the category badge tint
}

const POSTS: BlogPost[] = [
  {
    slug: 'building-a-10-agent-enterprise-ai-os',
    category: 'AI Engineering',
    title: 'Building a 10-Agent Enterprise AI OS',
    excerpt:
      "What does it look like to design an AI system like a Fortune 500 org chart? I built a 10-agent executive team — each with formal specs, I/O contracts, and escalation paths — and ran it in production.",
    date: 'May 12, 2026',
    readTime: '6 min read',
    image: 'https://motionsites.ai/assets/hero-stellar-ai-v2-preview-DjvxjG3C.gif',
    accentColor: 'rgba(118, 33, 177, 0.25)',
  },
  {
    slug: 'from-330k-records-to-a-clear-story',
    category: 'Data Analytics',
    title: 'From 330K Records to a Clear Story',
    excerpt:
      "I analyzed 330,000+ COVID-19 records in SSMS using CTEs, JOINs, and aggregate functions, then built Tableau dashboards to surface country-level trends. Here's what that process taught me about data storytelling.",
    date: 'Apr 24, 2026',
    readTime: '5 min read',
    image: 'https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif',
    accentColor: 'rgba(0, 182, 168, 0.2)',
  },
  {
    slug: 'automating-the-cleanup-at-envera',
    category: 'Data Engineering',
    title: 'Automating the Cleanup at Envera',
    excerpt:
      "Manual resident data-cleaning was eating hours every week. I built an automation tool with IT that replaced the entire manual process — here's how I approached it from a data engineer's perspective.",
    date: 'Apr 3, 2026',
    readTime: '4 min read',
    image: 'https://motionsites.ai/assets/hero-designpro-preview-D8c5_een.gif',
    accentColor: 'rgba(190, 76, 0, 0.22)',
  },
];

// Thin pill badge per category
const CategoryBadge: React.FC<{ label: string; accent: string }> = ({ label, accent }) => (
  <span
    className="inline-block text-[#D7E2EA] font-medium uppercase tracking-widest"
    style={{
      fontSize: 'clamp(0.6rem, 1vw, 0.72rem)',
      background: accent,
      border: '1px solid rgba(215,226,234,0.18)',
      borderRadius: 999,
      padding: '3px 12px',
    }}
  >
    {label}
  </span>
);

const BlogCard: React.FC<{ post: BlogPost; floatDelay: number }> = ({ post, floatDelay }) => (
  <FloatingCard
    floatDelay={floatDelay}
    className="rounded-[28px] h-full"
  >
    <div
      className="flex flex-col h-full rounded-[28px]"
      style={{
        background: 'linear-gradient(145deg, #14141a 0%, #0e0e13 100%)',
        border: '1px solid rgba(215,226,234,0.10)',
      }}
    >
      {/* Image */}
      <div className="relative overflow-hidden rounded-t-[26px]" style={{ height: 'clamp(160px, 18vw, 220px)' }}>
        <img
          src={post.image}
          alt={post.title}
          loading="lazy"
          className="w-full h-full object-cover"
          style={{ transition: 'transform 0.5s ease' }}
          onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.04)')}
          onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
        />
        {/* subtle dark vignette at bottom of image */}
        <div
          aria-hidden
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to bottom, transparent 55%, #14141a 100%)',
            pointerEvents: 'none',
          }}
        />
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 gap-3 p-5 md:p-6">
        <CategoryBadge label={post.category} accent={post.accentColor} />

        <h3
          className="text-[#D7E2EA] font-semibold leading-snug"
          style={{ fontSize: 'clamp(1rem, 1.6vw, 1.25rem)' }}
        >
          {post.title}
        </h3>

        <p
          className="text-[#D7E2EA] font-light leading-relaxed flex-1"
          style={{ fontSize: 'clamp(0.8rem, 1.1vw, 0.95rem)', opacity: 0.55 }}
        >
          {post.excerpt}
        </p>

        {/* Footer */}
        <div
          className="flex items-center justify-between pt-4"
          style={{ borderTop: '1px solid rgba(215,226,234,0.08)' }}
        >
          <div className="flex items-center gap-3">
            <span
              className="text-[#D7E2EA] font-light"
              style={{ fontSize: 'clamp(0.7rem, 1vw, 0.82rem)', opacity: 0.45 }}
            >
              {post.date}
            </span>
            <span style={{ width: 3, height: 3, borderRadius: '50%', background: 'rgba(215,226,234,0.3)' }} />
            <span
              className="text-[#D7E2EA] font-light"
              style={{ fontSize: 'clamp(0.7rem, 1vw, 0.82rem)', opacity: 0.45 }}
            >
              {post.readTime}
            </span>
          </div>

          {/* Read link */}
          <button
            className="flex items-center gap-1 text-[#D7E2EA] font-medium uppercase tracking-widest
              group transition-opacity duration-200 hover:opacity-70"
            style={{ fontSize: 'clamp(0.65rem, 0.9vw, 0.78rem)' }}
          >
            Read
            <ArrowUpRight
              size={14}
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </button>
        </div>
      </div>
    </div>
  </FloatingCard>
);

const BlogSection: React.FC = () => {
  return (
    <section
      id="blog"
      className="bg-[#0C0C0C] px-5 sm:px-8 md:px-10 pt-24 sm:pt-28 md:pt-36 pb-28 sm:pb-32 md:pb-40"
    >
      {/* Heading block */}
      <div className="flex flex-col items-center gap-4 mb-16 sm:mb-20 md:mb-24">
        <FadeIn delay={0} y={40}>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight text-center"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            Blog
          </h2>
        </FadeIn>

        <FadeIn delay={0.15} y={20}>
          <p
            className="text-[#D7E2EA] font-light uppercase tracking-widest text-center"
            style={{ fontSize: 'clamp(0.75rem, 1.2vw, 1rem)', opacity: 0.45 }}
          >
            Writing on AI engineering, data systems, and content creation
          </p>
        </FadeIn>
      </div>

      {/* Cards grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        style={{ perspective: 1200 }}
      >
        {POSTS.map((post, i) => (
          <FadeIn key={post.slug} delay={i * 0.12} y={40}>
            <BlogCard post={post} floatDelay={i * 0.9} />
          </FadeIn>
        ))}
      </div>
    </section>
  );
};

export default BlogSection;
