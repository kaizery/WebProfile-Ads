import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import type { StatItem } from "../types";
import { useInView } from "../hooks/useInView";
import { useWebsiteContent } from "../hooks/useWebsiteContent";

const STATS: readonly StatItem[] = [
  {
    id: "placements",
    label: "Tenaga Kerja Ditempatkan di Tambang",
    suffix: "+",
    target: 12500,
    prefix: "",
  },
  {
    id: "partners",
    label: "Perusahaan Tambang & Smelter Mitra",
    suffix: "+",
    target: 50,
    prefix: "",
  },
  {
    id: "operators",
    label: "Operator Alat Berat Bersertifikat",
    suffix: "+",
    target: 3000,
    prefix: "",
  },
  {
    id: "satisfaction",
    label: "Kepuasan Klien Tambang",
    suffix: "%",
    target: 98,
    prefix: "",
  },
] as const;

interface AnimatedCounterProps {
  readonly target: number;
  readonly suffix: string;
  readonly isInView: boolean;
}

function AnimatedCounter({ target, suffix, isInView }: AnimatedCounterProps) {
  const [count, setCount] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!isInView || hasAnimated.current) return;
    hasAnimated.current = true;

    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let frame = 0;

    const timer = setInterval(() => {
      frame++;
      const progress = frame / steps;
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(increment * frame * eased);
      setCount(Math.min(current, target));

      if (frame >= steps) {
        setCount(target);
        clearInterval(timer);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <span className="tabular-nums">
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function Statistics() {
  const { ref, isInView } = useInView({ threshold: 0.2 });
  const { content } = useWebsiteContent();

  const stats = content.stats;

  return (
    <section className="relative py-16 sm:py-24" ref={ref}>
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-electric/[0.02] to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="glass-panel rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-12 border-electric/10">
          <div className="text-center mb-10 sm:mb-12">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase text-gold border border-gold/25 bg-gold/5"
            >
              {stats.badge}
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-4 sm:mt-6 font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-ink"
            >
              {stats.title}
            </motion.h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {STATS.map((stat, index) => {
              const dynamicStat = stats.items[index] || stat;
              return (
                <motion.div
                  key={stat.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.15 + index * 0.1 }}
                  className="flex flex-col items-center text-center p-4 sm:p-6 rounded-xl bg-white/60 border border-line hover:bg-white/80 transition-all duration-300"
                >
                  <span className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-electric to-cyber-purple bg-clip-text text-transparent">
                    <AnimatedCounter
                      target={dynamicStat.target}
                      suffix={stat.suffix}
                      isInView={isInView}
                    />
                  </span>
                  <span className="mt-2 text-xs sm:text-sm text-charcoal tracking-wide uppercase">
                    {dynamicStat.label}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
