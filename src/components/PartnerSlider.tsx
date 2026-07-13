import { motion } from "framer-motion";
import { useInView } from "../hooks/useInView";

const PARTNERS = [
  "PT Vale Indonesia Tbk",
  "PT Smelting",
  "PT Antam Tbk",
  "PT Weda Bay Nickel",
  "PT Halmahera Persada Lygend",
  "PT Huayou Cobalt Nickel",
  "PT Indonesia Morowali Industrial Park",
  "PT Gunbuster Nickel Industry",
  "PT Sulawesi Mining Investment",
  "PT Chandra Asri Petrochemical",
  "PT Meibel Energy",
  "PT Central Sulawesi Nickel",
] as const;

function PartnerLogo({ name }: { readonly name: string }) {
  return (
    <div className="flex items-center justify-center min-w-[180px] sm:min-w-[220px] h-16 sm:h-20 px-6 sm:px-8 rounded-xl border border-line bg-white/50 mx-2 sm:mx-3 shrink-0 hover:bg-white/80 hover:border-electric/20 hover:shadow-md transition-all duration-300">
      <span className="text-xs sm:text-sm font-semibold tracking-wide text-charcoal/70 whitespace-nowrap select-none">
        {name}
      </span>
    </div>
  );
}

export default function PartnerSlider() {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section id="partners" className="relative py-16 sm:py-24 overflow-hidden" ref={ref}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-8 sm:mb-12">
        <div className="text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase text-neon border border-neon/25 bg-neon/5"
          >
            Mitra Tambang & Smelter
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 sm:mt-6 font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-ink"
          >
            Dipercaya oleh Perusahaan Tambang Nikel Terkemuka
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-3 sm:mt-4 max-w-xl mx-auto text-sm sm:text-base text-charcoal leading-relaxed"
          >
            Bermitra dengan perusahaan pertambangan dan smelter nikel
            terkemuka yang beroperasi di kawasan Morowali dan sekitarnya,
            Sulawesi Tengah.
          </motion.p>
        </div>
      </div>

      {/* Carousel - Row 1 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="relative mb-4"
      >
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-platinum-bg to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-platinum-bg to-transparent z-10 pointer-events-none" />

        <div className="flex animate-carousel" style={{ width: "max-content" }}>
          {[...PARTNERS, ...PARTNERS].map((name, i) => (
            <PartnerLogo key={`row1-${i}`} name={name} />
          ))}
        </div>
      </motion.div>

      {/* Carousel - Row 2 (reversed) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="relative"
      >
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-platinum-bg to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-platinum-bg to-transparent z-10 pointer-events-none" />

        <div
          className="flex animate-carousel"
          style={{
            width: "max-content",
            animationDirection: "reverse",
            animationDuration: "35s",
          }}
        >
          {[...PARTNERS.slice().reverse(), ...PARTNERS.slice().reverse()].map((name, i) => (
            <PartnerLogo key={`row2-${i}`} name={name} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
