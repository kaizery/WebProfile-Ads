import { motion } from "framer-motion";
import {
  HardHat,
  Users,
  ClipboardList,
  ArrowUpRight,
} from "lucide-react";
import type { FeatureCard } from "../types";
import { useInView } from "../hooks/useInView";
import { useWebsiteContent } from "../hooks/useWebsiteContent";

const FEATURES: readonly FeatureCard[] = [
  {
    id: "operator-alat-berat",
    title: "Penyediaan Operator Alat Berat",
    description:
      "Rekrutmen dan penempatan operator alat berat bersertifikat SIMO untuk berbagai unit pertambangan nikel, termasuk Excavator, Dump Truck, Bulldozer, Crane, Wheel Loader, dan Motor Grader — dengan jaminan kompetensi teknis dan kepatuhan standar keselamatan kerja (K3) tambang.",
    icon: "HardHat",
    accent: "electric",
  },
  {
    id: "admin-staf-tambang",
    title: "Tenaga Kerja Administrasi & Staf Kantor Tambang",
    description:
      "Penyediaan tenaga kerja profesional untuk posisi administrasi dan pendukung operasional di lokasi tambang dan smelter nikel, meliputi staf HR, admin logistik, finance, procurement, dokumen, serta koordinator lapangan yang terlatih dan berpengalaman.",
    icon: "ClipboardList",
    accent: "purple",
  },
  {
    id: "outsourcing-tambang",
    title: "Manajemen Alih Daya (Outsourcing) Tambang",
    description:
      "Layanan alih daya tenaga kerja menyeluruh untuk kebutuhan operasional tambang nikel — mencakup rekrutmen, penggajian, administrasi kepegawaian, asuransi, sertifikasi K3 berkala, serta pengelolaan hubungan industrial sesuai regulasi ketenagakerjaan Indonesia dan standar SMKP tambang.",
    icon: "Users",
    accent: "gold",
  },
] as const;

const ICON_MAP = {
  HardHat,
  ClipboardList,
  Users,
} as const;

const ACCENT_STYLES = {
  electric: {
    text: "text-electric",
    border: "border-electric/25",
    glow: "group-hover:shadow-[0_8px_40px_rgba(0,82,255,0.12)]",
    iconBg: "bg-gradient-to-br from-electric/15 to-electric/5",
  },
  purple: {
    text: "text-cyber-purple",
    border: "border-cyber-purple/25",
    glow: "group-hover:shadow-[0_8px_40px_rgba(139,92,246,0.12)]",
    iconBg: "bg-gradient-to-br from-cyber-purple/15 to-cyber-purple/5",
  },
  gold: {
    text: "text-gold",
    border: "border-gold/25",
    glow: "group-hover:shadow-[0_8px_40px_rgba(184,134,11,0.12)]",
    iconBg: "bg-gradient-to-br from-gold/15 to-gold/5",
  },
} as const;

export default function Features() {
  const { ref, isInView } = useInView({ threshold: 0.15 });
  const { content } = useWebsiteContent();

  const services = content.services;

  return (
    <section id="services" className="relative py-20 sm:py-32" ref={ref}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase text-electric border border-electric/25 bg-electric/5"
          >
            {services.badge}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 sm:mt-6 font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-ink"
          >
            {services.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-3 sm:mt-4 max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-charcoal leading-relaxed"
          >
            {services.description}
          </motion.p>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {FEATURES.map((feature, index) => {
            const dynamicFeature = services.items[index] || feature;
            const Icon = ICON_MAP[feature.icon as keyof typeof ICON_MAP];
            const styles = ACCENT_STYLES[feature.accent];

            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.15 }}
                className={`group relative rounded-2xl border ${styles.border} bg-white/70 backdrop-blur-md shadow-lg shadow-zinc-200/50 p-6 sm:p-8 transition-all duration-500 hover:-translate-y-1 hover:bg-white/90 ${styles.glow}`}
              >
                {/* Icon */}
                <div
                  className={`flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-xl ${styles.iconBg} mb-5 sm:mb-6`}
                >
                  <Icon size={24} className={`sm:w-7 sm:h-7 ${styles.text}`} />
                </div>

                {/* Content */}
                <h3 className="text-lg sm:text-xl font-bold text-ink mb-2 sm:mb-3 flex items-center gap-2">
                  {dynamicFeature.title}
                  <ArrowUpRight
                    size={18}
                    className="opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </h3>
                <p className="text-sm sm:text-base text-charcoal leading-relaxed">
                  {dynamicFeature.description}
                </p>

                {/* Corner decoration */}
                <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-transparent to-electric/[0.02] rounded-bl-2xl rounded-tr-2xl" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
