import { ReactNode, useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';

export function ScrollProgressBar() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  if (shouldReduceMotion) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-16 left-0 right-0 z-40 h-[2px] origin-left bg-[#9A7228] dark:bg-[#C69C4E] pointer-events-none"
    />
  );
}

interface Tilt3DCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}

export function Tilt3DCard({
  children,
  className = '',
}: Tilt3DCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);

  const rawGlowX = useMotionValue(50);
  const rawGlowY = useMotionValue(50);
  const rawGlowOpacity = useMotionValue(0);
  const glowOpacity = useSpring(rawGlowOpacity, { stiffness: 240, damping: 26 });

  const sheenBackground = useMotionTemplate`radial-gradient(420px circle at ${rawGlowX}% ${rawGlowY}%, rgba(198, 156, 78, 0.14), transparent 65%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    rawGlowX.set(px * 100);
    rawGlowY.set(py * 100);
    rawGlowOpacity.set(1);
  };

  const handleMouseLeave = () => {
    rawGlowOpacity.set(0);
  };

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.985 }}
      transition={{ type: 'spring', stiffness: 320, damping: 26 }}
      className={`relative will-change-transform ${className}`}
    >
      {children}
      <motion.div
        aria-hidden="true"
        style={{
          opacity: glowOpacity,
          background: sheenBackground,
        }}
        className="pointer-events-none absolute inset-0 z-20"
      />
    </motion.div>
  );
}

interface KineticRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function KineticReveal({
  children,
  delay = 0,
  className = '',
}: KineticRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, clipPath: 'inset(0 0 100% 0)' }}
      whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.55,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ArchitecturalDivider({ className = '' }: { className?: string }) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <div
        aria-hidden="true"
        className={`h-px w-full bg-black/10 dark:bg-white/10 ${className}`}
      />
    );
  }

  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className={`h-px w-full origin-left bg-black/15 dark:bg-white/15 ${className}`}
    />
  );
}
