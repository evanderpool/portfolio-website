import React, { useState } from 'react';
import { Github, Linkedin, Instagram, Facebook } from 'lucide-react';
import { motion } from 'framer-motion';
import FadeIn from '../components/FadeIn';
import ShaderBackground from '../components/ShaderBackground';
import ContactButton from '../components/ContactButton';

/* ─── TikTok SVG (not in lucide-react) ──────────────────────────────────── */
const TikTokIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88
      2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a
      6.34 6.34 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34
      6.34 6.34 0 0 0 6.33-6.34V8.69a8.14 8.14 0 0 0 4.77 1.52V6.76a4.85 4.85 0 0
      1-1-.07z"/>
  </svg>
);

/* ─── Social link data ───────────────────────────────────────────────────── */
const SOCIALS = [
  {
    label: 'GitHub',
    href: 'https://github.com/evanderpool',
    icon: <Github size={20} />,
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/erick-vanderpool',
    icon: <Linkedin size={20} />,
  },
  {
    label: 'Instagram',
    href: 'https://instagram.com',
    icon: <Instagram size={20} />,
  },
  {
    label: 'TikTok',
    href: 'https://tiktok.com',
    icon: <TikTokIcon size={20} />,
  },
  {
    label: 'Facebook',
    href: 'https://facebook.com',
    icon: <Facebook size={20} />,
  },
];

/* ─── Social icon button ─────────────────────────────────────────────────── */
const SocialButton: React.FC<{
  href: string;
  label: string;
  icon: React.ReactNode;
}> = ({ href, label, icon }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ scale: 1.12, y: -4 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 350, damping: 20 }}
      className="relative flex items-center justify-center rounded-full"
      style={{
        width: 52,
        height: 52,
        border: hovered
          ? '2px solid rgba(215,226,234,0.7)'
          : '2px solid rgba(215,226,234,0.22)',
        color: '#D7E2EA',
        background: hovered
          ? 'linear-gradient(135deg, rgba(118,33,177,0.35) 0%, rgba(182,0,168,0.25) 100%)'
          : 'rgba(215,226,234,0.04)',
        backdropFilter: 'blur(8px)',
        boxShadow: hovered
          ? '0 0 22px rgba(182,0,168,0.30), 0 4px 16px rgba(0,0,0,0.4)'
          : '0 2px 8px rgba(0,0,0,0.3)',
        transition: 'border 0.25s, background 0.25s, box-shadow 0.25s',
        cursor: 'pointer',
      }}
    >
      {icon}
    </motion.a>
  );
};

/* ─── Section ────────────────────────────────────────────────────────────── */
const ContactSection: React.FC = () => (
  <section
    id="contact"
    className="relative overflow-hidden
      rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px]
      min-h-screen flex flex-col items-center justify-center
      px-5 sm:px-8 md:px-10 py-28 sm:py-32 md:py-40"
    style={{ background: '#0C0C0C' }}
  >
    {/* flowing WebGL shader background */}
    <ShaderBackground />

    {/* subtle centre-darkening overlay so text pops */}
    <div
      aria-hidden
      className="absolute inset-0 pointer-events-none"
      style={{
        background:
          'radial-gradient(ellipse 70% 60% at 50% 50%, transparent 0%, rgba(12,12,12,0.55) 100%)',
      }}
    />

    {/* content */}
    <div className="relative z-10 flex flex-col items-center text-center gap-8 sm:gap-10">

      {/* heading */}
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading font-black uppercase leading-none tracking-tight"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Contact
        </h2>
      </FadeIn>

      {/* tagline */}
      <FadeIn delay={0.15} y={20}>
        <p
          className="text-[#D7E2EA] font-light uppercase tracking-widest leading-relaxed
            max-w-md"
          style={{ fontSize: 'clamp(0.8rem, 1.3vw, 1.05rem)', opacity: 0.6 }}
        >
          Have a project in mind? Let&apos;s build something remarkable together.
        </p>
      </FadeIn>

      {/* contact button */}
      <FadeIn delay={0.28} y={20}>
        <motion.div
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 300, damping: 18 }}
        >
          <ContactButton />
        </motion.div>
      </FadeIn>

      {/* email */}
      <FadeIn delay={0.38} y={16}>
        <a
          href="mailto:erick.vanderpool2@outlook.com"
          className="text-[#D7E2EA] font-light tracking-wide transition-opacity duration-200 hover:opacity-70"
          style={{ fontSize: 'clamp(0.75rem, 1.1vw, 0.95rem)', opacity: 0.45 }}
        >
          erick.vanderpool2@outlook.com
        </a>
      </FadeIn>

      {/* divider */}
      <FadeIn delay={0.46} y={0}>
        <div
          className="w-16"
          style={{ height: 1, background: 'rgba(215,226,234,0.18)' }}
        />
      </FadeIn>

      {/* social row */}
      <FadeIn delay={0.52} y={20}>
        <div className="flex items-center gap-4 sm:gap-5">
          {SOCIALS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.52 + i * 0.08, duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <SocialButton href={s.href} label={s.label} icon={s.icon} />
            </motion.div>
          ))}
        </div>
      </FadeIn>
    </div>
  </section>
);

export default ContactSection;
