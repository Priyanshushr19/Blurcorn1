import { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
  useReducedMotion,
} from 'framer-motion';
import { ArrowRight, Leaf } from 'lucide-react';
import heroTerrarium from '../../assets/hero-terrarium.jpg';
import { useCompanySettings } from '../../context/CompanySettingsContext';

const PARTICLES = [
  { top: '16%', left: '14%', size: 'h-1.5 w-1.5', delay: '0s' },
  { top: '28%', left: '84%', size: 'h-2 w-2', delay: '1.4s' },
  { top: '72%', left: '18%', size: 'h-1.5 w-1.5', delay: '2.2s' },
  { top: '64%', left: '86%', size: 'h-1 w-1', delay: '0.8s' },
  { top: '42%', left: '8%', size: 'h-1.5 w-1.5', delay: '3.1s' },
  { top: '82%', left: '72%', size: 'h-2 w-2', delay: '1.8s' },
];

export default function BotanicalHero() {
  const { settings } = useCompanySettings();
  const shouldReduceMotion = useReducedMotion();
  const heroRef = useRef(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 70, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 70, damping: 20 });

  const terrariumX = useTransform(smoothX, [-1, 1], [-18, 18]);
  const terrariumY = useTransform(smoothY, [-1, 1], [-14, 14]);
  const leafBackX = useTransform(smoothX, [-1, 1], [14, -14]);
  const leafBackY = useTransform(smoothY, [-1, 1], [10, -10]);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const scrollTerrariumY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const scrollTextY = useTransform(scrollYProgress, [0, 1], [0, 42]);
  const scrollBgY = useTransform(scrollYProgress, [0, 1], [0, 120]);

  const handleMouseMove = (e) => {
    if (shouldReduceMotion || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const headingWords = (settings.heroHeading || settings.brandName || 'Bluecorn').split(' ');

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-cream pb-16 pt-28 lg:pb-20 lg:pt-24"
    >
      {/* Layered soft atmospheric gradients */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: scrollBgY }}
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <div className="absolute -left-32 top-16 h-[520px] w-[520px] rounded-full bg-sage/25 blur-[110px]" />
        <div className="absolute -right-20 top-10 h-[560px] w-[560px] rounded-full bg-gold/15 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 h-[340px] w-[620px] rounded-full bg-ivory/70 blur-[90px]" />
      </motion.div>

      {/* Subtle decorative botanical SVG line art */}
      <motion.svg
        style={shouldReduceMotion ? undefined : { x: leafBackX, y: leafBackY }}
        viewBox="0 0 260 260"
        className="pointer-events-none absolute -left-16 bottom-10 h-64 w-64 text-forest/[0.06]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        aria-hidden="true"
      >
        <path d="M40 220 C90 150, 140 90, 220 30" />
        <path d="M90 165 C60 120, 80 75, 130 95" />
        <path d="M135 120 C175 110, 200 135, 165 165" />
        <path d="M170 80 C150 40, 175 20, 205 45" />
      </motion.svg>

      <div className="editorial-container relative z-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
        {/* LEFT CONTENT */}
        <motion.div
          style={shouldReduceMotion ? undefined : { y: scrollTextY }}
          className="lg:col-span-6"
        >
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-forest/15 bg-ivory/70 px-4 py-1.5 backdrop-blur-sm"
          >
            <Leaf className="h-3.5 w-3.5 text-gold-dark" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-forest">
              {settings.heroLabel || 'DISCOVER THE BEAUTY OF NATURE'}
            </span>
          </motion.div>

          <h1 className="font-serif text-[clamp(3.6rem,7.8vw,6.8rem)] font-medium leading-[0.94] text-forest">
            {headingWords.map((word, index) => (
              <motion.span
                key={`${word}-${index}`}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.72,
                  delay: 0.1 + index * 0.09,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mr-3 inline-block"
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 font-serif text-2xl italic text-gold-dark sm:text-3xl"
          >
            {settings.heroSubheading || "Nature's Finest. Thoughtfully Curated."}
          </motion.p>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-lg text-base leading-relaxed text-bark/75 sm:text-[17px]"
          >
            {settings.heroDescription}
          </motion.p>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.56, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link to="/products" className="btn-primary group">
              <span>{settings.heroPrimaryCtaLabel || 'Explore Collection'}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link to="/about" className="btn-outline">
              Discover Our Story
            </Link>
          </motion.div>

          {/* Subtle editorial bottom divider note */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.75 }}
            className="mt-12 flex items-center gap-6 border-t border-forest/10 pt-6 text-xs uppercase tracking-[0.2em] text-bark/55"
          >
            <span>Natural Herbs</span>
            <span className="h-1 w-1 rounded-full bg-gold" aria-hidden="true" />
            <span>Botanical Roots</span>
            <span className="h-1 w-1 rounded-full bg-gold" aria-hidden="true" />
            <span>Fine Powders</span>
          </motion.div>
        </motion.div>

        {/* RIGHT VISUAL — Floating Glass Terrarium */}
        <motion.div
          style={shouldReduceMotion ? undefined : { y: scrollTerrariumY }}
          className="relative flex items-center justify-center lg:col-span-6"
        >
          <motion.div
            style={shouldReduceMotion ? undefined : { x: terrariumX, y: terrariumY }}
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex w-full max-w-[540px] items-center justify-center"
          >
            {/* Outer champagne-gold orbital trail */}
            <div
              className="animate-slow-orbit pointer-events-none absolute inset-[-18px] rounded-full border border-gold/25 sm:inset-[-28px]"
              aria-hidden="true"
            >
              <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-gold shadow-[0_0_16px_rgba(198,165,106,0.9)]" />
            </div>

            {/* Inner delicate sage orbital trail */}
            <div
              className="animate-slow-orbit-reverse pointer-events-none absolute inset-[2%] rounded-full border border-dashed border-forest/15"
              aria-hidden="true"
            >
              <span className="absolute bottom-6 left-[12%] h-2 w-2 rounded-full bg-sage" />
            </div>

            {/* Drifting golden particles */}
            {PARTICLES.map((p, idx) => (
              <span
                key={idx}
                style={{ top: p.top, left: p.left, animationDelay: p.delay }}
                className={`animate-drift pointer-events-none absolute rounded-full bg-gold/70 ${p.size}`}
                aria-hidden="true"
              />
            ))}

            {/* Floating Terrarium Sphere */}
            <div className="animate-slow-float relative aspect-square w-[88%] overflow-hidden rounded-full border border-ivory/70 bg-cream shadow-terrarium ring-1 ring-forest/5">
              <img
                src={heroTerrarium}
                alt="Floating glass botanical terrarium with lush ferns, moss, roots, and white chamomile blossoms"
                loading="eager"
                fetchpriority="high"
                className="h-full w-full scale-[1.06] object-cover object-center"
              />
              {/* Subtle glass sheen highlight */}
              <div
                className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_22%,rgba(255,253,245,0.42),transparent_42%),radial-gradient(circle_at_75%_82%,rgba(23,61,39,0.12),transparent_48%)]"
                aria-hidden="true"
              />
            </div>

            {/* Floating soft grounded shadow beneath sphere */}
            <div
              className="pointer-events-none absolute -bottom-7 h-8 w-[60%] rounded-full bg-forest/15 blur-2xl"
              aria-hidden="true"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
