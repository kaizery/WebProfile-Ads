import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import type { NavItem } from "../types";
import { useWebsiteContent } from "../hooks/useWebsiteContent";

const NAV_ITEMS: readonly (Omit<NavItem, "label"> & { id: keyof import("../hooks/useWebsiteContent").NavContent })[] = [
  { id: "home", href: "#home" },
  { id: "about", href: "#about" },
  { id: "services", href: "#services" },
  { id: "whyUs", href: "#why-us" },
  { id: "contact", href: "#contact" },
] as const;

interface NavbarProps {
  readonly activeSection?: string;
}

export default function Navbar({ activeSection = "home" }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { content } = useWebsiteContent();

  const handleScroll = useCallback(() => {
    setIsScrolled(window.scrollY > 20);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  const handleNavClick = useCallback((href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "glass-panel-strong glow-electric shadow-lg shadow-zinc-200/50"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-20 items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#home");
            }}
            className="flex items-center gap-2 sm:gap-3 group"
          >
            {content?.hero?.logoUrl ? (
              <img src={content.hero.logoUrl} alt="Logo" className="h-9 sm:h-10 object-contain rounded" />
            ) : (
              <div className="relative flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg bg-gradient-to-br from-electric to-cyber-purple font-display font-bold text-white text-xs sm:text-sm tracking-wider transition-shadow duration-300 group-hover:shadow-[0_0_25px_rgba(0,82,255,0.35)]">
                ADS
              </div>
            )}
            <div className="flex flex-col">
              <span className={`font-display text-sm sm:text-base font-bold tracking-wider transition-colors duration-300 ${isScrolled ? "text-ink" : "text-white"}`}>
                PT ADS
              </span>
              <span className={`hidden sm:block text-[10px] tracking-widest uppercase transition-colors duration-300 ${isScrolled ? "text-slate-medium" : "text-gray-300"}`}>
                Solusi Tenaga Kerja
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href.replace("#", "");
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className={`relative px-4 py-2 text-sm font-medium tracking-wide transition-all duration-300 rounded-lg ${
                    isActive
                      ? "text-electric"
                      : isScrolled
                        ? "text-charcoal hover:text-ink"
                        : "text-gray-200 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-lg bg-electric/10 border border-electric/25"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{content.nav?.[item.id] || "Loading..."}</span>
                </a>
              );
            })}
          </div>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("#contact");
              }}
              className="relative px-5 py-2.5 text-sm font-semibold text-white rounded-lg bg-gradient-to-r from-electric to-electric-light transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,82,255,0.4)] hover:scale-[1.02] active:scale-[0.98]"
            >
              Hubungi Kami
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className={`md:hidden relative z-50 p-2 rounded-lg transition-colors duration-300 ${isScrolled ? "text-ink" : "text-white"}`}
            aria-label={isMobileMenuOpen ? "Tutup menu" : "Buka menu"}
          >
            <AnimatePresence mode="wait">
              {isMobileMenuOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X size={24} />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu size={24} />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 top-0 z-40 bg-platinum-bg/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col items-center justify-center h-full gap-2 px-6">
              {NAV_ITEMS.map((item, index) => {
                const isActive = activeSection === item.href.replace("#", "");
                return (
                  <motion.a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.href);
                    }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.08, duration: 0.4 }}
                    className={`w-full max-w-xs py-4 px-6 text-center text-lg font-medium tracking-wide rounded-xl transition-all duration-300 ${
                      isActive
                        ? "bg-electric/10 text-electric border border-electric/25"
                        : "text-charcoal hover:text-ink hover:bg-white/60"
                    }`}
                  >
                    {content.nav?.[item.id] || "Loading..."}
                  </motion.a>
                );
              })}
              <motion.a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick("#contact");
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: NAV_ITEMS.length * 0.08, duration: 0.4 }}
                className="mt-4 w-full max-w-xs py-4 px-6 text-center text-lg font-semibold text-white rounded-xl bg-gradient-to-r from-electric to-electric-light"
              >
                Hubungi Kami
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
