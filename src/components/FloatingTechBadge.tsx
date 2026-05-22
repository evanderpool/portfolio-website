import { motion } from 'framer-motion';

interface FloatingTechBadgeProps {
  label: string;
  index: number;
}

export default function FloatingTechBadge({ label, index }: FloatingTechBadgeProps) {
  // Vary float amplitude + duration per badge so they never all sync
  const amplitude = 6 + (index % 4) * 2;
  const duration  = 3.2 + (index % 5) * 0.7;
  const delay     = (index % 7) * 0.3;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06, duration: 0.5, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number] }}
    >
      <motion.span
        animate={{ y: [0, -amplitude, 0] }}
        transition={{ duration, delay, repeat: Infinity, ease: 'easeInOut' }}
        whileHover={{ scale: 1.08, y: -amplitude - 2 }}
        style={{
          display: 'inline-block',
          padding: '6px 16px',
          borderRadius: 999,
          border: '1px solid rgba(215,226,234,0.22)',
          background: 'rgba(215,226,234,0.05)',
          color: '#D7E2EA',
          fontFamily: "'Kanit', sans-serif",
          fontWeight: 400,
          letterSpacing: '0.05em',
          fontSize: 'clamp(0.7rem, 1vw, 0.88rem)',
          cursor: 'default',
          backdropFilter: 'blur(4px)',
          willChange: 'transform',
          whiteSpace: 'nowrap',
        }}
      >
        {label}
      </motion.span>
    </motion.div>
  );
}
