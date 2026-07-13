import { motion } from "framer-motion";
import { Eye, Target, Award, ShieldCheck, Lightbulb, HeartHandshake } from "lucide-react";
import { useInView } from "../hooks/useInView";
import { useWebsiteContent } from "../hooks/useWebsiteContent";

interface ValueItem {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly icon: typeof ShieldCheck;
}

const VALUES: readonly ValueItem[] = [
  {
    id: "profesionalisme",
    title: "Profesionalisme",
    description: "Standar keselamatan kerja (K3) tertinggi dengan tenaga kerja terlatih dan bersertifikat untuk lingkungan tambang yang menuntut.",
    icon: ShieldCheck,
  },
  {
    id: "integritas",
    title: "Integritas",
    description: "Transparansi dan akuntabilitas dalam setiap pengelolaan tenaga kerja, memastikan kepatuhan terhadap regulasi ketenagakerjaan dan keselamatan tambang.",
    icon: HeartHandshake,
  },
  {
    id: "inovasi",
    title: "Inovasi",
    description: "Penerapan sistem rekrutmen dan pelatihan berbasis teknologi untuk menghasilkan tenaga kerja tambang yang kompeten dan siap tempat dengan cepat.",
    icon: Lightbulb,
  },
] as const;

export default function AboutSection() {
  const { ref, isInView } = useInView({ threshold: 0.1 });
  const { content } = useWebsiteContent();

  const about = content.about;

  return (
    <section id="about" className="relative py-20 sm:py-32" ref={ref}>
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-electric/[0.015] to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase text-electric border border-electric/25 bg-electric/5"
          >
            {about.badge}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 sm:mt-6 font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-ink"
          >
            {about.title}
          </motion.h2>
        </div>

        {/* Company Profile with Image */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-panel rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-12 border-electric/10 mb-10 sm:mb-14 overflow-hidden"
        >
          {/* Mining image banner */}
          <div className="relative -mx-6 sm:-mx-8 lg:-mx-12 -mt-6 sm:-mt-8 lg:-mt-12 mb-8 h-48 sm:h-56 lg:h-64">
            <img
              src={about.image || "https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?auto=format&fit=crop&w=1920&q=80"}
              alt="Proses penambangan nikel di Morowali, Sulawesi Tengah"
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-white/30 to-transparent" />
            <div className="absolute bottom-4 left-6 sm:left-8 lg:left-12">
              <span className="glass-panel text-xs sm:text-sm font-semibold text-ink px-4 py-1.5 rounded-full tracking-wide">
                Morowali, Sulawesi Tengah — Jantung Industri Nikel Indonesia
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-ink mb-4 flex items-center gap-2">
                <Award size={20} className="text-electric" />
                Siapa PT ADS?
              </h3>
              <div className="space-y-3 text-sm sm:text-base text-charcoal leading-relaxed">
                <p>{about.p1}</p>
                <p>{about.p2}</p>
              </div>
            </div>

            <div className="space-y-6">
              {/* Visi */}
              <div className="flex gap-4">
                <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-electric/10 text-electric shrink-0">
                  <Eye size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-ink mb-1">Visi</h4>
                  <p className="text-sm text-charcoal leading-relaxed">
                    {about.visi}
                  </p>
                </div>
              </div>

              {/* Misi */}
              <div className="flex gap-4">
                <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-cyber-purple/10 text-cyber-purple shrink-0">
                  <Target size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-ink mb-1">Misi</h4>
                  <ul className="text-sm text-charcoal leading-relaxed space-y-1.5 list-disc list-inside">
                    {about.misi.map((m, i) => <li key={i}>{m}</li>)}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Core Values */}
        <div className="text-center mb-8 sm:mb-10">
          <motion.h3
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-xl sm:text-2xl md:text-3xl font-bold text-ink"
          >
            Nilai-Nilai Inti Perusahaan
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {VALUES.map((value, index) => {
            const dynamicValue = about.values[index] || value;
            const Icon = value.icon;
            return (
              <motion.div
                key={value.id}
                initial={{ opacity: 0, y: 25 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.35 + index * 0.12 }}
                className="group glass-panel rounded-2xl p-6 sm:p-8 border-electric/10 hover:-translate-y-1 transition-all duration-500 hover:bg-white/90"
              >
                <div className="flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-br from-electric/15 to-cyber-purple/10 text-electric mb-5 sm:mb-6 group-hover:shadow-[0_4px_20px_rgba(0,82,255,0.12)] transition-shadow duration-300">
                  <Icon size={24} className="sm:w-7 sm:h-7" />
                </div>
                <h4 className="text-lg sm:text-xl font-bold text-ink mb-2">
                  {dynamicValue.title}
                </h4>
                <p className="text-sm sm:text-base text-charcoal leading-relaxed">
                  {dynamicValue.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
