import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import AboutSection from "../components/AboutSection";
import Features from "../components/Features";
import Statistics from "../components/Statistics";
import WhyChooseUs from "../components/WhyChooseUs";
import PartnerSlider from "../components/PartnerSlider";
import StitchAIWidget from "../components/StitchAIWidget";
import Footer from "../components/Footer";

const SECTION_IDS = [
  "home",
  "about",
  "services",
  "why-us",
  "partners",
  "contact",
] as const;

export default function LandingPage() {
  const [activeSection, setActiveSection] = useState("home");

  // Track active section on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-40% 0px -60% 0px" }
    );

    for (const id of SECTION_IDS) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-platinum-bg text-ink">
      <Navbar activeSection={activeSection} />
      <main>
        <Hero />
        <AboutSection />
        <Features />
        <Statistics />
        <WhyChooseUs />
        <PartnerSlider />
      </main>
      <Footer />
      <StitchAIWidget />
    </div>
  );
}
