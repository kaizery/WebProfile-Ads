import { useState, useCallback, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  Globe,
} from "lucide-react";

/* Inline social icons — lucide-react no longer ships brand/social logos */
function LinkedinIcon({ size = 16, className }: { readonly size?: number; readonly className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function TwitterIcon({ size = 16, className }: { readonly size?: number; readonly className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function InstagramIcon({ size = 16, className }: { readonly size?: number; readonly className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

import type { FooterColumn, SocialLink } from "../types";
import { useInView } from "../hooks/useInView";
import { useWebsiteContent } from "../hooks/useWebsiteContent";

const FOOTER_COLUMNS: readonly FooterColumn[] = [
  {
    title: "Layanan",
    items: [
      "Pencarian Eksekutif",
      "Alih Daya Tenaga Kerja",
      "Konsultasi Manajemen Talenta",
      "Pengelolaan Penggajian",
      "Pelatihan & Pengembangan",
    ],
  },
  {
    title: "Perusahaan",
    items: [
      "Tentang PT ADS",
      "Tim Manajemen",
      "Karir di PT ADS",
      "Media & Pers",
      "Tanggung Jawab Sosial",
    ],
  },
  {
    title: "Sumber Daya",
    items: [
      "Panduan Industri",
      "Laporan Tahunan",
      "Artikel & Blog",
      "Sertifikasi",
      "Pertanyaan Umum",
    ],
  },
] as const;

const SOCIAL_LINKS: readonly SocialLink[] = [
  { platform: "LinkedIn", url: "https://linkedin.com", icon: "linkedin" },
  { platform: "Twitter", url: "https://twitter.com", icon: "twitter" },
  { platform: "Instagram", url: "https://instagram.com", icon: "instagram" },
  { platform: "Situs Web", url: "https://ptads.co.id", icon: "globe" },
] as const;

const SOCIAL_ICON_MAP = {
  linkedin: LinkedinIcon,
  twitter: TwitterIcon,
  instagram: InstagramIcon,
  globe: Globe,
} as const;

export default function Footer() {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { ref, isInView } = useInView({ threshold: 0.05 });
  const { content } = useWebsiteContent();

  const contact = content.contact;

  const handleNewsletter = useCallback(
    async (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (!email.trim() || isSubmitting) return;

      setIsSubmitting(true);
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setIsSubscribed(true);
      setIsSubmitting(false);
      setEmail("");
    },
    [email, isSubmitting]
  );

  return (
    <footer
      id="contact"
      className="relative border-t border-line bg-platinum-bg-alt"
      ref={ref}
    >
      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-electric/20 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-10 lg:gap-12"
        >
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4 sm:mb-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-electric to-cyber-purple font-display font-bold text-white text-sm tracking-wider">
                ADS
              </div>
              <div>
                <h3 className="font-display text-base font-bold tracking-wider text-ink">
                  PT ADS
                </h3>
                <span className="text-[10px] tracking-widest uppercase text-slate-medium">
                  Solusi Tenaga Kerja
                </span>
              </div>
            </div>

            <p className="text-sm text-charcoal leading-relaxed max-w-sm mb-5 sm:mb-6">
              {contact.description}
            </p>

            <div className="space-y-2.5 text-sm text-charcoal">
              <div className="flex items-center gap-2.5">
                <MapPin size={16} className="text-electric shrink-0" />
                <span>{contact.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone size={16} className="text-electric shrink-0" />
                <span>{contact.phone}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail size={16} className="text-electric shrink-0" />
                <span>{contact.email}</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-2.5 mt-5 sm:mt-6">
              {SOCIAL_LINKS.map((link) => {
                const Icon =
                  SOCIAL_ICON_MAP[link.icon as keyof typeof SOCIAL_ICON_MAP];
                return (
                  <a
                    key={link.platform}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-9 h-9 rounded-lg bg-white/70 border border-line text-charcoal hover:text-electric hover:bg-electric/10 hover:border-electric/20 transition-all duration-300"
                    aria-label={link.platform}
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Link Columns */}
          {FOOTER_COLUMNS.map((column, index) => (
            <motion.div
              key={column.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
            >
              <h4 className="text-sm font-semibold text-ink tracking-wide uppercase mb-4">
                {column.title}
              </h4>
              <ul className="space-y-2.5">
                {column.items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-sm text-charcoal hover:text-electric transition-colors duration-200 hover:translate-x-1 inline-block"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 sm:mt-16 glass-panel rounded-2xl p-6 sm:p-8 border-electric/10"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-6">
            <div>
              <h4 className="text-base sm:text-lg font-semibold text-ink">
                Tetap Terinformasi
              </h4>
              <p className="mt-1 text-sm text-charcoal">
                Dapatkan informasi terkini seputar industri ketenagakerjaan,
                tren sumber daya manusia, dan insight perusahaan secara berkala.
              </p>
            </div>

            <form
              onSubmit={handleNewsletter}
              className="flex items-center gap-2 w-full sm:w-auto shrink-0"
            >
              {isSubscribed ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-neon/10 border border-neon/20 text-neon text-sm font-medium"
                >
                  <span className="text-lg">✓</span>
                  Berlangganan Berhasil!
                </motion.div>
              ) : (
                <>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Masukkan alamat email"
                    required
                    disabled={isSubmitting}
                    className="flex-1 sm:w-56 bg-platinum-bg border border-line rounded-xl px-4 py-2.5 text-sm text-ink placeholder:text-slate-light outline-none focus:border-electric/30 transition-colors disabled:opacity-50"
                    aria-label="Alamat email untuk berlangganan"
                  />
                  <button
                    type="submit"
                    disabled={!email.trim() || isSubmitting}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-electric to-electric-light text-white text-sm font-semibold transition-all duration-300 hover:shadow-[0_0_25px_rgba(0,82,255,0.3)] disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
                  >
                    {isSubmitting ? (
                      <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        Langganan
                        <ArrowRight size={14} />
                      </>
                    )}
                  </button>
                </>
              )}
            </form>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-10 sm:mt-12 pt-6 sm:pt-8 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-medium"
        >
          <span>
            © {new Date().getFullYear()} PT ADS. Seluruh hak dilindungi.
          </span>
          <div className="flex items-center gap-4 sm:gap-6">
            <a href="#" className="hover:text-electric transition-colors">
              Kebijakan Privasi
            </a>
            <a href="#" className="hover:text-electric transition-colors">
              Syarat & Ketentuan
            </a>
            <a href="#" className="hover:text-electric transition-colors">
              Kebijakan Cookie
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
