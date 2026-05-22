import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Github } from 'lucide-react';
import { getProjectBySlug } from '../data/projects';
import FloatingOrbs from '../components/FloatingOrbs';
import FloatingTechBadge from '../components/FloatingTechBadge';
import FadeIn from '../components/FadeIn';

/* ── page-level enter animation ─────────────────────────────────────────── */
const EASE = [0.25, 0.1, 0.25, 1] as [number, number, number, number];

const pageVariants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5, ease: EASE } },
  exit:    { opacity: 0, transition: { duration: 0.3 } },
};

/* ── decorative 3-D props re-used from About section ───────────────────── */
const DECO_IMAGES = [
  {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png',
    className: 'w-[90px] sm:w-[120px] md:w-[160px]',
    style: { position: 'absolute' as const, top: '6%',  left:  '2%' },
    x: -60, delay: 0.1,
  },
  {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png',
    className: 'w-[90px] sm:w-[120px] md:w-[160px]',
    style: { position: 'absolute' as const, top: '6%',  right: '2%' },
    x: 60, delay: 0.15,
  },
  {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png',
    className: 'w-[70px] sm:w-[100px] md:w-[130px]',
    style: { position: 'absolute' as const, bottom: '8%', left:  '3%' },
    x: -60, delay: 0.25,
  },
  {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png',
    className: 'w-[80px] sm:w-[110px] md:w-[145px]',
    style: { position: 'absolute' as const, bottom: '8%', right: '3%' },
    x: 60, delay: 0.3,
  },
];

export default function ProjectPage() {
  const { slug } = useParams<{ slug: string }>();
  const project   = getProjectBySlug(slug ?? '');

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center"
        style={{ background: '#0C0C0C', fontFamily: "'Kanit', sans-serif" }}>
        <p className="text-[#D7E2EA] text-xl mb-6">Project not found.</p>
        <Link to="/" className="text-[#D7E2EA] underline opacity-60 hover:opacity-100">
          ← Back to Portfolio
        </Link>
      </div>
    );
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={project.slug}
        variants={pageVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        style={{ background: '#0C0C0C', fontFamily: "'Kanit', sans-serif", overflowX: 'clip' }}
      >

        {/* ══════════════════════════════════════════════════
            TOP NAV BAR
        ══════════════════════════════════════════════════ */}
        <motion.nav
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="flex items-center justify-between px-6 md:px-10 pt-6 md:pt-8"
          style={{ position: 'relative', zIndex: 30 }}
        >
          <Link
            to="/"
            className="flex items-center gap-2 text-[#D7E2EA] font-medium uppercase
              tracking-wider text-sm md:text-base transition-opacity duration-200 hover:opacity-60"
          >
            <ArrowLeft size={16} />
            Portfolio
          </Link>

          <div className="flex items-center gap-4">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-[#D7E2EA] font-medium uppercase
                  tracking-wider text-sm md:text-base transition-opacity duration-200 hover:opacity-60"
              >
                Live Demo <ArrowUpRight size={15} />
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[#D7E2EA] font-medium uppercase
                tracking-wider text-sm md:text-base transition-opacity duration-200 hover:opacity-60"
            >
              <Github size={15} /> GitHub
            </a>
          </div>
        </motion.nav>

        {/* ══════════════════════════════════════════════════
            HERO
        ══════════════════════════════════════════════════ */}
        <section
          className="relative flex flex-col items-center justify-center text-center
            min-h-[80vh] px-5 sm:px-8 md:px-10 py-20"
          style={{ overflow: 'hidden' }}
        >
          <FloatingOrbs accentColor={project.accentColor} />

          {/* decorative 3-D props */}
          {DECO_IMAGES.map((d, i) => (
            <FadeIn key={i} delay={d.delay} x={d.x} y={0} duration={0.9}>
              <div style={d.style} className="pointer-events-none">
                <img src={d.src} alt="" className={d.className} />
              </div>
            </FadeIn>
          ))}

          {/* faint project number watermark */}
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.04 }}
            transition={{ delay: 0.3, duration: 1 }}
            className="absolute font-black text-[#D7E2EA] select-none pointer-events-none leading-none"
            style={{ fontSize: 'clamp(14rem, 36vw, 380px)', top: '50%', left: '50%',
              transform: 'translate(-50%, -50%)', zIndex: 0 }}
          >
            {project.num}
          </motion.span>

          {/* content */}
          <div className="relative z-10 flex flex-col items-center gap-5 sm:gap-6">

            <FadeIn delay={0.2} y={0}>
              <span
                className="text-[#D7E2EA] font-medium uppercase tracking-widest"
                style={{ fontSize: 'clamp(0.65rem, 1.1vw, 0.9rem)', opacity: 0.5 }}
              >
                {project.category}
              </span>
            </FadeIn>

            <FadeIn delay={0.3} y={40}>
              <h1
                className="hero-heading font-black uppercase leading-none tracking-tight"
                style={{ fontSize: 'clamp(2.6rem, 9vw, 110px)' }}
              >
                {project.name}
              </h1>
            </FadeIn>

            <FadeIn delay={0.44} y={20}>
              <p
                className="text-[#D7E2EA] font-light leading-relaxed max-w-2xl"
                style={{ fontSize: 'clamp(0.9rem, 1.5vw, 1.15rem)', opacity: 0.65 }}
              >
                {project.tagline}
              </p>
            </FadeIn>

            <FadeIn delay={0.56} y={16}>
              <div className="flex items-center gap-4 flex-wrap justify-center">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-full font-medium uppercase
                    tracking-widest text-[#D7E2EA] border-2 border-[#D7E2EA]
                    px-7 py-2.5 text-sm transition-colors duration-200 hover:bg-[#D7E2EA]/10"
                >
                  <Github size={15} /> View on GitHub
                </a>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-full font-medium uppercase
                      tracking-widest text-white px-7 py-2.5 text-sm"
                    style={{
                      background: 'linear-gradient(123deg,#18011F 7%,#B600A8 37%,#7621B0 72%,#BE4C00 100%)',
                      outline: '2px solid white',
                      outlineOffset: '-3px',
                    }}
                  >
                    Live Demo <ArrowUpRight size={14} />
                  </a>
                )}
              </div>
            </FadeIn>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════
            IMAGE GRID
        ══════════════════════════════════════════════════ */}
        <section className="px-5 sm:px-8 md:px-10 pb-16">
          <FadeIn delay={0} y={30}>
            <div className="flex gap-3 sm:gap-4 max-w-6xl mx-auto">
              {/* left col 40% — stacked pair */}
              <div className="flex flex-col gap-3 sm:gap-4" style={{ width: '40%' }}>
                {[project.images[0], project.images[1]].map((img, i) => (
                  <motion.img
                    key={i}
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.35 }}
                    className="w-full object-cover rounded-[32px] sm:rounded-[40px]"
                    style={{ height: i === 0 ? 'clamp(130px,16vw,230px)' : 'clamp(160px,22vw,340px)' }}
                  />
                ))}
              </div>
              {/* right col 60% — tall single */}
              <motion.img
                src={project.images[2].src}
                alt={project.images[2].alt}
                loading="lazy"
                whileHover={{ scale: 1.015 }}
                transition={{ duration: 0.35 }}
                className="w-full object-cover rounded-[32px] sm:rounded-[40px]"
                style={{ width: '60%', minHeight: 'clamp(290px,38vw,570px)' }}
              />
            </div>
          </FadeIn>
        </section>

        {/* ══════════════════════════════════════════════════
            OVERVIEW + FEATURES  (white rounded card)
        ══════════════════════════════════════════════════ */}
        <section
          className="bg-white rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px]
            px-5 sm:px-8 md:px-10 pt-16 sm:pt-20 md:pt-28 pb-20 sm:pb-24 md:pb-32"
        >
          <div className="max-w-5xl mx-auto">

            {/* Overview */}
            <FadeIn delay={0} y={30}>
              <h2
                className="text-[#0C0C0C] font-black uppercase leading-none tracking-tight mb-8"
                style={{ fontSize: 'clamp(2rem, 6vw, 72px)' }}
              >
                Overview
              </h2>
            </FadeIn>
            <FadeIn delay={0.1} y={20}>
              <p
                className="text-[#0C0C0C] font-light leading-relaxed mb-16 sm:mb-20"
                style={{ fontSize: 'clamp(0.95rem, 1.5vw, 1.2rem)', opacity: 0.7, maxWidth: '72ch' }}
              >
                {project.description}
              </p>
            </FadeIn>

            {/* Features */}
            <FadeIn delay={0} y={30}>
              <h2
                className="text-[#0C0C0C] font-black uppercase leading-none tracking-tight mb-2"
                style={{ fontSize: 'clamp(2rem, 6vw, 72px)' }}
              >
                Features
              </h2>
            </FadeIn>

            <div className="mt-6">
              {project.features.map((f, i) => (
                <FadeIn key={f.num} delay={i * 0.08} y={24}>
                  <div
                    className="flex items-start gap-6 md:gap-10 py-7 sm:py-9"
                    style={{
                      borderTop: i === 0 ? '1px solid rgba(12,12,12,0.15)' : undefined,
                      borderBottom: '1px solid rgba(12,12,12,0.15)',
                    }}
                  >
                    <span
                      className="font-black text-[#0C0C0C] leading-none flex-shrink-0"
                      style={{ fontSize: 'clamp(2rem, 6vw, 80px)' }}
                    >
                      {f.num}
                    </span>
                    <div className="flex flex-col gap-1.5 pt-1">
                      <span
                        className="font-medium uppercase text-[#0C0C0C] leading-tight"
                        style={{ fontSize: 'clamp(0.9rem, 1.8vw, 1.6rem)' }}
                      >
                        {f.title}
                      </span>
                      <span
                        className="font-light leading-relaxed text-[#0C0C0C]"
                        style={{ fontSize: 'clamp(0.82rem, 1.3vw, 1.1rem)', opacity: 0.6 }}
                      >
                        {f.desc}
                      </span>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════
            TECH STACK  (dark section, floating badges)
        ══════════════════════════════════════════════════ */}
        <section
          className="relative bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px]
            -mt-10 sm:-mt-12 md:-mt-14 z-10
            px-5 sm:px-8 md:px-10 pt-16 sm:pt-20 md:pt-28 pb-24 sm:pb-28 md:pb-36"
          style={{ overflow: 'hidden' }}
        >
          <FloatingOrbs accentColor={project.accentColor} />

          <div className="relative z-10 max-w-5xl mx-auto">
            <FadeIn delay={0} y={30}>
              <h2
                className="hero-heading font-black uppercase leading-none tracking-tight
                  text-center mb-12 sm:mb-16"
                style={{ fontSize: 'clamp(2rem, 7vw, 100px)' }}
              >
                Tech Stack
              </h2>
            </FadeIn>

            <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
              {project.tech.map((t, i) => (
                <FloatingTechBadge key={t} label={t} index={i} />
              ))}
            </div>

            {/* bottom CTA */}
            <FadeIn delay={0.4} y={20}>
              <div className="flex justify-center mt-16 sm:mt-20 gap-4 flex-wrap">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-full font-medium uppercase
                    tracking-widest text-[#D7E2EA] border-2 border-[#D7E2EA]
                    px-8 py-3 text-sm transition-colors duration-200 hover:bg-[#D7E2EA]/10"
                >
                  <Github size={15} /> View on GitHub
                </a>
                <Link
                  to="/"
                  className="flex items-center gap-2 rounded-full font-medium uppercase
                    tracking-widest text-[#D7E2EA] border-2 border-[#D7E2EA]/40
                    px-8 py-3 text-sm transition-colors duration-200 hover:bg-[#D7E2EA]/10"
                >
                  <ArrowLeft size={15} /> All Projects
                </Link>
              </div>
            </FadeIn>
          </div>
        </section>

      </motion.div>
    </AnimatePresence>
  );
}
