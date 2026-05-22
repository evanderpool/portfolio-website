import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';

gsap.registerPlugin(ScrollTrigger);

const SKILLS = [
  {
    num: '01',
    name: 'AI Engineering',
    desc: 'Design and deployment of multi-agent systems, RAG pipelines, and LLM-powered applications using Anthropic Claude, Groq, and LangGraph for enterprise-grade automation.',
    color: '#7621B0',
  },
  {
    num: '02',
    name: 'Data Engineering',
    desc: 'ETL pipeline design, database administration, data migrations, and quality systems — built to keep enterprise data reliable, clean, and audit-ready.',
    color: '#00B6A8',
  },
  {
    num: '03',
    name: 'Data Analytics',
    desc: 'SQL-driven analysis, Power BI and Tableau dashboards, and data storytelling that turns raw records into clear decisions and operational insight.',
    color: '#4A90E2',
  },
  {
    num: '04',
    name: 'Content Creation',
    desc: 'Technical curriculum design, digital marketing assets, and brand visuals — produced with Adobe Creative Suite and the same precision applied to the systems behind them.',
    color: '#D4850A',
  },
  {
    num: '05',
    name: 'Web Development',
    desc: 'Full-stack applications with React, Next.js, TypeScript, and FastAPI — from interactive frontends to streaming REST APIs, deployed and production-ready.',
    color: '#BE4C00',
  },
];

const PARTICLE_COUNT = 50;
const CONNECT_DIST = 100;

interface Particle {
  x: number; y: number;   // screen-space coords (Y=0 top, Y=H bottom)
  vx: number; vy: number;
  baseX: number; baseY: number;
  skillIndex: number;
}

const ServicesSection: React.FC = () => {
  const sectionRef  = useRef<HTMLDivElement>(null);
  const canvasRef   = useRef<HTMLCanvasElement>(null);
  const rowRefs     = useRef<(HTMLDivElement | null)[]>([]);
  const activeSkillRef = useRef<number>(0);

  useEffect(() => {
    const canvas  = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    let W = section.offsetWidth  || window.innerWidth;
    let H = section.offsetHeight || window.innerHeight;

    // ── Three.js ────────────────────────────────────────────────────────────────
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(W, H);

    const scene = new THREE.Scene();
    // Orthographic: X=[0,W] left→right, Y=[0,H] bottom→top (THREE native)
    // Particle positions stored in screen-space (Y=0 top), flipped when writing to buffer
    const camera = new THREE.OrthographicCamera(0, W, H, 0, -1, 1);

    // ── Particles ────────────────────────────────────────────────────────────────
    const particles: Particle[] = [];
    const ptPos = new Float32Array(PARTICLE_COUNT * 3);
    const ptCol = new Float32Array(PARTICLE_COUNT * 3);

    // Dark base color on white background
    const baseColor   = new THREE.Color('#1C1C1C');
    const skillColors = SKILLS.map((s) => new THREE.Color(s.color));

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const x = Math.random() * W;
      const y = Math.random() * H;
      particles.push({
        x, y,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        baseX: x, baseY: y,
        skillIndex: i % SKILLS.length,
      });
      ptPos[i * 3]     = x;
      ptPos[i * 3 + 1] = H - y;   // screen → THREE Y
      ptPos[i * 3 + 2] = 0;
      ptCol[i * 3]     = baseColor.r;
      ptCol[i * 3 + 1] = baseColor.g;
      ptCol[i * 3 + 2] = baseColor.b;
    }

    const ptGeo = new THREE.BufferGeometry();
    ptGeo.setAttribute('position', new THREE.BufferAttribute(ptPos, 3));
    ptGeo.setAttribute('color',    new THREE.BufferAttribute(ptCol, 3));
    const ptMat = new THREE.PointsMaterial({
      size: 3,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      sizeAttenuation: false,
    });
    scene.add(new THREE.Points(ptGeo, ptMat));

    // ── Constellation lines ───────────────────────────────────────────────────────
    const MAX_SEGS = Math.ceil((PARTICLE_COUNT * (PARTICLE_COUNT - 1)) / 2);
    const linePos   = new Float32Array(MAX_SEGS * 6);
    const lineGeo   = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePos, 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x1C1C1C,
      transparent: true,
      opacity: 0.1,
    });
    scene.add(new THREE.LineSegments(lineGeo, lineMat));

    // ── Attractor positions (cached) ─────────────────────────────────────────────
    let attractors: { x: number; y: number }[] = SKILLS.map((_, i) => ({
      x: W * 0.06,
      y: H * ((i + 0.5) / SKILLS.length),
    }));

    const computeAttractors = () => {
      const sRect = section.getBoundingClientRect();
      attractors = rowRefs.current.map((row, i) => {
        if (!row) return { x: W * 0.06, y: H * ((i + 0.5) / SKILLS.length) };
        const r = row.getBoundingClientRect();
        return {
          x: r.left  - sRect.left + 50,
          y: r.top   - sRect.top  + r.height / 2,
        };
      });
    };
    requestAnimationFrame(computeAttractors);

    // ── Animation loop ────────────────────────────────────────────────────────────
    let frameId: number;
    let sectionVisible = false;
    const distSq = CONNECT_DIST * CONNECT_DIST;

    // Pause the GPU loop when the section is scrolled out of view
    const observer = new IntersectionObserver(
      ([entry]) => { sectionVisible = entry.isIntersecting; },
      { threshold: 0.01 },
    );
    observer.observe(section);

    const tick = () => {
      frameId = requestAnimationFrame(tick);
      if (!sectionVisible) return;

      const activeIdx  = activeSkillRef.current;
      const attractor  = attractors[activeIdx] ?? { x: W * 0.5, y: H * 0.5 };
      const activeColor = skillColors[activeIdx] ?? baseColor;

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const p     = particles[i];
        const owned = p.skillIndex === activeIdx;

        if (owned) {
          p.vx += (attractor.x - p.x) * 0.004;
          p.vy += (attractor.y - p.y) * 0.004;
          ptCol[i * 3]     += (activeColor.r - ptCol[i * 3])     * 0.07;
          ptCol[i * 3 + 1] += (activeColor.g - ptCol[i * 3 + 1]) * 0.07;
          ptCol[i * 3 + 2] += (activeColor.b - ptCol[i * 3 + 2]) * 0.07;
        } else {
          p.vx += (p.baseX - p.x) * 0.001;
          p.vy += (p.baseY - p.y) * 0.001;
          ptCol[i * 3]     += (baseColor.r - ptCol[i * 3])     * 0.03;
          ptCol[i * 3 + 1] += (baseColor.g - ptCol[i * 3 + 1]) * 0.03;
          ptCol[i * 3 + 2] += (baseColor.b - ptCol[i * 3 + 2]) * 0.03;
        }

        p.vx *= 0.94;  p.vy *= 0.94;
        p.x  += p.vx;  p.y  += p.vy;

        if (p.x < 0) { p.x = 0; p.vx =  Math.abs(p.vx) * 0.5; }
        if (p.x > W) { p.x = W; p.vx = -Math.abs(p.vx) * 0.5; }
        if (p.y < 0) { p.y = 0; p.vy =  Math.abs(p.vy) * 0.5; }
        if (p.y > H) { p.y = H; p.vy = -Math.abs(p.vy) * 0.5; }

        ptPos[i * 3]     = p.x;
        ptPos[i * 3 + 1] = H - p.y;  // screen → THREE Y
        ptPos[i * 3 + 2] = 0;
      }

      ptGeo.attributes.position.needsUpdate = true;
      ptGeo.attributes.color.needsUpdate    = true;

      // Rebuild lines
      let li = 0;
      for (let i = 0; i < PARTICLE_COUNT - 1; i++) {
        for (let j = i + 1; j < PARTICLE_COUNT; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          if (dx * dx + dy * dy < distSq) {
            linePos[li * 6]     = particles[i].x;
            linePos[li * 6 + 1] = H - particles[i].y;
            linePos[li * 6 + 2] = 0;
            linePos[li * 6 + 3] = particles[j].x;
            linePos[li * 6 + 4] = H - particles[j].y;
            linePos[li * 6 + 5] = 0;
            li++;
          }
        }
      }
      lineGeo.setDrawRange(0, li * 2);
      lineGeo.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);
    };

    tick();

    // ── GSAP ScrollTrigger ────────────────────────────────────────────────────────
    const ctx = gsap.context(() => {
      // Hide all row elements initially
      rowRefs.current.forEach((row) => {
        if (!row) return;
        gsap.set(row.querySelector('.sk-num'),  { x: -120, opacity: 0 });
        gsap.set(row.querySelector('.sk-name'), { x:  120, opacity: 0 });
        gsap.set(row.querySelector('.sk-desc'), { y:   20, opacity: 0 });
        gsap.set(row.querySelector('.sk-line'), { scaleX: 0, transformOrigin: 'left center' });
      });

      const tl = gsap.timeline();

      rowRefs.current.forEach((row, i) => {
        if (!row) return;
        const at = i * 1.0;
        tl.to(row.querySelector('.sk-num'),  { x: 0, opacity: 1, duration: 0.6, ease: 'power2.out' }, at)
          .to(row.querySelector('.sk-name'), { x: 0, opacity: 1, duration: 0.6, ease: 'power2.out' }, at + 0.12)
          .to(row.querySelector('.sk-desc'), { y: 0, opacity: 1, duration: 0.5, ease: 'power1.out' }, at + 0.28)
          .to(row.querySelector('.sk-line'), {
            scaleX: 1, duration: 0.8, ease: 'power1.inOut',
            transformOrigin: 'left center',
          }, at + 0.18);
      });

      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: `+=${window.innerHeight * 5}`,
        pin: true,
        pinSpacing: true,
        scrub: 1,
        animation: tl,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          activeSkillRef.current = Math.min(
            Math.floor(self.progress * SKILLS.length),
            SKILLS.length - 1,
          );
        },
      });
    });

    // ── Resize ────────────────────────────────────────────────────────────────────
    const onResize = () => {
      W = section.offsetWidth;
      H = section.offsetHeight;
      renderer.setSize(W, H);
      camera.right = W;
      camera.top   = H;
      camera.updateProjectionMatrix();
      computeAttractors();
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
      ctx.revert();
      renderer.dispose();
      ptGeo.dispose();
      ptMat.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative bg-white rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px]"
      style={{ height: '100vh', overflow: 'clip' }}
    >
      {/* Three.js canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ zIndex: 0 }}
      />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col px-5 sm:px-8 md:px-10 py-8 sm:py-10">

        {/* Heading — dark text on white */}
        <h2
          className="font-black uppercase text-center leading-none tracking-tight text-[#0C0C0C] mb-4 sm:mb-5 flex-shrink-0"
          style={{ fontSize: 'clamp(3rem, 8vw, 120px)' }}
        >
          Skills
        </h2>

        {/* Skills list */}
        <div className="max-w-5xl mx-auto w-full flex flex-col justify-between flex-1 pb-8 sm:pb-10">
          {SKILLS.map((skill, i) => (
            <div
              key={skill.num}
              ref={(el) => { rowRefs.current[i] = el; }}
              className="flex items-center gap-5 md:gap-8 py-2 sm:py-3 relative"
            >
              {/* Animated bottom divider */}
              <div
                className="sk-line absolute bottom-0 left-0 right-0"
                style={{ height: '1px', background: 'rgba(12,12,12,0.15)' }}
              />

              {/* Number — skill accent colour */}
              <span
                className="sk-num font-black leading-none flex-shrink-0"
                style={{ fontSize: 'clamp(2rem, 5vw, 72px)', color: skill.color }}
              >
                {skill.num}
              </span>

              {/* Name + description */}
              <div className="flex flex-col justify-center gap-0.5">
                <span
                  className="sk-name font-medium uppercase text-[#0C0C0C] leading-tight"
                  style={{ fontSize: 'clamp(0.9rem, 1.8vw, 1.7rem)' }}
                >
                  {skill.name}
                </span>
                <span
                  className="sk-desc font-light leading-relaxed max-w-2xl text-[#0C0C0C]"
                  style={{ fontSize: 'clamp(0.72rem, 1.2vw, 1rem)', opacity: 0.55 }}
                >
                  {skill.desc}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ServicesSection;
