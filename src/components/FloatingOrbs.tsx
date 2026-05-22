import { motion } from 'framer-motion';

interface Orb {
  size: number;
  x: string;
  y: string;
  color: string;
  blur: number;
  duration: number;
  delay: number;
  amplitude: number;
}

const BASE_ORBS: Orb[] = [
  { size: 420, x: '-8%',  y: '5%',   color: 'rgba(118,33,177,0.22)',  blur: 90,  duration: 9,  delay: 0,    amplitude: 30 },
  { size: 320, x: '75%',  y: '-5%',  color: 'rgba(182,0,168,0.18)',   blur: 80,  duration: 11, delay: 1.5,  amplitude: 25 },
  { size: 260, x: '55%',  y: '60%',  color: 'rgba(190,76,0,0.16)',    blur: 70,  duration: 8,  delay: 0.8,  amplitude: 35 },
  { size: 200, x: '10%',  y: '70%',  color: 'rgba(118,33,177,0.14)',  blur: 60,  duration: 13, delay: 2.2,  amplitude: 20 },
  { size: 180, x: '85%',  y: '45%',  color: 'rgba(24,1,31,0.55)',     blur: 50,  duration: 10, delay: 0.4,  amplitude: 28 },
  { size: 140, x: '30%',  y: '-8%',  color: 'rgba(182,0,168,0.12)',   blur: 45,  duration: 7,  delay: 3.0,  amplitude: 22 },
];

/** Convert a hex colour to rgba with a given alpha */
function hexToRgba(hex: string, alpha: number): string {
  const h = hex.replace('#', '');
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

interface FloatingOrbsProps {
  accentColor?: string; // hex, e.g. "#7621B0"
}

export default function FloatingOrbs({ accentColor }: FloatingOrbsProps) {
  return (
    <div
      aria-hidden
      style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}
    >
      {BASE_ORBS.map((orb, i) => {
        const color =
          i === 0 && accentColor?.startsWith('#')
            ? hexToRgba(accentColor, 0.22)
            : orb.color;

        return (
          <motion.div
            key={i}
            animate={{ y: [0, -orb.amplitude, 0], x: [0, orb.amplitude * 0.4, 0] }}
            transition={{
              duration: orb.duration,
              delay: orb.delay,
              repeat: Infinity,
              ease: 'easeInOut',
              repeatType: 'mirror',
            }}
            style={{
              position: 'absolute',
              left: orb.x,
              top: orb.y,
              width: orb.size,
              height: orb.size,
              borderRadius: '50%',
              background: color,
              filter: `blur(${orb.blur}px)`,
              willChange: 'transform',
            }}
          />
        );
      })}
    </div>
  );
}
