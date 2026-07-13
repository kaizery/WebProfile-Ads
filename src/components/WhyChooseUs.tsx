import { motion } from "framer-motion";
import { Database, ShieldCheck, Zap, HardHat, CheckCircle2 } from "lucide-react";
import { useInView } from "../hooks/useInView";
import { useWebsiteContent } from "../hooks/useWebsiteContent";

interface StrengthItem {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly points: readonly string[];
  readonly icon: typeof Database;
  readonly accent: string;
}

const STRENGTHS: readonly StrengthItem[] = [
  {
    id: "database",
    title: "Basis Data Tenaga Kerja Tambang Terlengkap",
    description: "Jaringan kandidat terverifikasi yang terus diperbarui khusus untuk kebutuhan industri tambang nikel.",
    points: [
      "Ribuan kandidat operator alat berat bersertifikat SIMO siap tempat",
      "Tenaga kerja administrasi dan staf tambang berpengalaman di site Morowali",
      "Seleksi ketat meliputi tes kesehatan, K3, dan kompetensi teknis tambang",
    ],
    icon: Database,
    accent: "electric",
  },
  {
    id: "compliance-k3",
    title: "Kepatuhan K3 & Regulasi Tambang",
    description: "Seluruh tenaga kerja yang ditempatkan memenuhi standar keselamatan dan regulasi pertambangan Indonesia.",
    points: [
      "Sesuai UU No. 3 Tahun 2020 tentang Pertambangan Minerba",
      "Kepatuhan SMKP (Sistem Manajemen Keselamatan Pertambangan)",
      "Sertifikasi K3 umum dan K3 pertambangan untuk seluruh karyawan",
      "Audit kepatuhan berkala bersama tim HSE klien",
    ],
    icon: ShieldCheck,
    accent: "purple",
  },
  {
    id: "speed",
    title: "Penempatan Cepat ke Lokasi Tambang",
    description: "Proses rekrutmen dan penempatan yang efisien untuk menjaga kontinuitas operasional proyek tambang.",
    points: [
      "Penempatan operator alat berat dalam rata-rata 7–14 hari kerja",
      "Dedicated recruiter khusus untuk setiap perusahaan mitra tambang",
      "Ketersediaan cadangan tenaga kerja untuk rotasi dan penggantian mendadak",
    ],
    icon: Zap,
    accent: "gold",
  },
  {
    id: "local-hire",
    title: "Perekrutan Tenaga Kerja Lokal Morowali",
    description: "Komitmen untuk memberdayakan tenaga kerja lokal Sulawesi Tengah guna mendukung perekonomian daerah.",
    points: [
      "Prioritas rekrutmen dari masyarakat Morowali dan sekitarnya",
      "Program pelatihan dan sertifikasi gratis untuk calon tenaga kerja lokal",
      "Kontribusi terhadap pengurangan pengangguran dan peningkatan keterampilan daerah",
    ],
    icon: HardHat,
    accent: "electric",
  },
] as const;

const ACCENT_MAP = {
  electric: {
    iconBg: "bg-gradient-to-br from-electric/15 to-electric/5",
    iconText: "text-electric",
    checkColor: "text-electric",
    border: "border-electric/25",
  },
  purple: {
    iconBg: "bg-gradient-to-br from-cyber-purple/15 to-cyber-purple/5",
    iconText: "text-cyber-purple",
    checkColor: "text-cyber-purple",
    border: "border-cyber-purple/25",
  },
  gold: {
    iconBg: "bg-gradient-to-br from-gold/15 to-gold/5",
    iconText: "text-gold",
    checkColor: "text-gold",
    border: "border-gold/25",
  },
} as const;

export default function WhyChooseUs() {
  const { ref, isInView } = useInView({ threshold: 0.1 });
  const { content } = useWebsiteContent();

  const whyUs = content.whyUs;

  return (
    <section id="why-us" className="relative py-20 sm:py-32" ref={ref}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase text-cyber-purple border border-cyber-purple/25 bg-cyber-purple/5"
          >
            {whyUs.badge}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 sm:mt-6 font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-ink"
          >
            {whyUs.title}
          </motion.h2>
        </div>

        {/* Strengths Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {STRENGTHS.map((strength, index) => {
            const dynamicItem = whyUs.items[index] || strength;
            const Icon = strength.icon;
            const styles = ACCENT_MAP[strength.accent as keyof typeof ACCENT_MAP];

            return (
              <motion.div
                key={strength.id}
                initial={{ opacity: 0, y: 25 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.12 }}
                className={`group rounded-2xl border ${styles.border} bg-white/70 backdrop-blur-md shadow-lg shadow-zinc-200/50 p-6 sm:p-8 transition-all duration-500 hover:-translate-y-1 hover:bg-white/90`}
              >
                <div className="flex items-start gap-4 mb-4">
                  <div
                    className={`flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-xl ${styles.iconBg} shrink-0`}
                  >
                    <Icon size={24} className={`sm:w-7 sm:h-7 ${styles.iconText}`} />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-ink">
                      {dynamicItem.title}
                    </h3>
                    <p className="text-sm text-charcoal mt-1 leading-relaxed">
                      {dynamicItem.description}
                    </p>
                  </div>
                </div>

                <ul className="space-y-2">
                  {strength.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-charcoal">
                      <CheckCircle2
                        size={16}
                        className={`${styles.checkColor} shrink-0 mt-0.5`}
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
