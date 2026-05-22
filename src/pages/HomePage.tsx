import { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import HeroSection     from '../sections/HeroSection';
import MarqueeSection  from '../sections/MarqueeSection';
import AboutSection    from '../sections/AboutSection';
import ProjectsSection from '../sections/ProjectsSection';
import BlogSection     from '../sections/BlogSection';

// Heavy sections lazy-loaded so Three.js / WebGL don't block initial paint
const ServicesSection = lazy(() => import('../sections/ServicesSection'));
const ContactSection  = lazy(() => import('../sections/ContactSection'));

export default function HomePage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      style={{
        backgroundColor: '#0C0C0C',
        fontFamily: "'Kanit', sans-serif",
        overflowX: 'clip',
      }}
    >
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <Suspense fallback={null}>
        <ServicesSection />
      </Suspense>
      <ProjectsSection />
      <BlogSection />
      <Suspense fallback={null}>
        <ContactSection />
      </Suspense>
    </motion.div>
  );
}
