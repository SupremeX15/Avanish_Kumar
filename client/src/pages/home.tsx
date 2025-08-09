import { useEffect } from "react";
import Header from "@/components/header";
import HeroSection from "@/components/hero-section";
import CompanyMarquee from "@/components/company-marquee";
import AboutSection from "@/components/about-section";
import ProjectsSection from "@/components/projects-section";
import ExperienceSection from "@/components/experience-section";
import AwardsSection from "@/components/awards-section";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";
import { useScrollProgress } from "@/hooks/use-scroll-progress";

export default function Home() {
  const scrollProgress = useScrollProgress();

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Progress Bar */}
      <div 
        className="progress-bar"
        style={{ width: `${scrollProgress}%` }}
      />
      
      <Header />
      <main>
        <HeroSection />
        <CompanyMarquee />
        <AboutSection />
        <ProjectsSection />
        <ExperienceSection />
        <AwardsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
