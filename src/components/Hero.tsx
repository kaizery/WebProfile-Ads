import { motion } from "framer-motion";
import { TrendingUp, Briefcase, Users, HardHat } from "lucide-react";
import GeometricBackground from "./GeometricBackground";
import { useWebsiteContent } from "../hooks/useWebsiteContent";

interface HeroProps {
  readonly onNavigate?: (section: string) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  const { content } = useWebsiteContent();

  const handleNavigate = (section: string) => {
    onNavigate?.(section);
    const element = document.querySelector(section);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Mining background image overlay */}
      <div className="absolute inset-0 z-0 bg-gray-900">
        <img
          src={content.hero.bgImage || "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1920&q=80"}
          alt="Hero Background"
          className="w-full h-full object-cover opacity-30"
          loading="eager"
        />
      </div>

      <GeometricBackground />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <div className="flex flex-col items-center text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-6 sm:mb-8"
          >
            <div className="glass-panel inline-flex items-center gap-2 px-4 py-2 rounded-full">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-electric opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-electric" />
              </span>
              <span className="text-xs sm:text-sm font-medium text-charcoal tracking-wide">
                {content.hero.badge}
              </span>
            </div>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="font-display text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight"
          >
            <span className="block text-ink">{content.hero.title1}</span>
            <span className="block mt-2 bg-gradient-to-r from-electric via-cyber-purple-light to-electric bg-clip-text text-transparent">
              {content.hero.title2}
            </span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-4 sm:mt-6 max-w-2xl text-base sm:text-lg md:text-xl text-white/90 drop-shadow-md font-medium leading-relaxed"
          >
            {content.hero.description}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center gap-3 sm:gap-4"
          >
            <button
              type="button"
              onClick={() => handleNavigate("#about")}
              className="px-6 sm:px-8 py-3 rounded-xl bg-gradient-to-r from-electric to-electric-light text-white font-semibold text-sm sm:text-base transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,82,255,0.4)] hover:scale-[1.02] active:scale-[0.98]"
            >
              Tentang Kami
            </button>
            <button
              type="button"
              onClick={() => handleNavigate("#services")}
              className="px-6 sm:px-8 py-3 rounded-xl glass-panel-strong text-ink font-semibold text-sm sm:text-base border border-line transition-all duration-300 hover:bg-white/90 hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]"
            >
              Layanan Kami
            </button>
          </motion.div>

          {/* Quick Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="mt-12 sm:mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-8 w-full max-w-2xl"
          >
            {[
              { icon: Briefcase, label: "Perusahaan Tambang Mitra", value: "50+" },
              { icon: Users, label: "Tenaga Kerja Ditempatkan", value: "12.5K+" },
              { icon: HardHat, label: "Operator Alat Berat Tersertifikasi", value: "3K+" },
              { icon: TrendingUp, label: "Tingkat Kepuasan Klien", value: "98%" },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex flex-col items-center gap-1.5">
                <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-electric/10 text-electric shadow-sm">
                  <Icon size={20} className="sm:w-6 sm:h-6" />
                </div>
                <span className="text-lg sm:text-xl font-bold text-ink">
                  {value}
                </span>
                <span className="text-[10px] sm:text-xs text-charcoal tracking-wide text-center leading-tight">
                  {label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-platinum-bg to-transparent" />
    </section>
  );
}
